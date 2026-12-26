import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import {
  DEBUG_LOGS_KEY,
  appendDebugLog,
  clearDebugLogs,
  flushDebugLogs,
  loadDebugLogs,
} from '../src/platform/debugLog.ts';

const memoryStorage = new Map<string, string>();

Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key: string) => memoryStorage.get(key) ?? null,
    setItem: (key: string, value: string) => {
      memoryStorage.set(key, value);
    },
    removeItem: (key: string) => {
      memoryStorage.delete(key);
    },
    clear: () => {
      memoryStorage.clear();
    },
  },
});

describe('debugLog', () => {
  beforeEach(async () => {
    memoryStorage.clear();
    await clearDebugLogs();
  });

  it('buffers logs in memory and writes one entry under multiple tags on flush', async () => {
    const before = memoryStorage.get(DEBUG_LOGS_KEY);
    appendDebugLog(['popup', 'perf', 'popup'], 'rendered in 5 ms', {
      level: 'info',
      data: { renderMs: 5 },
    });

    // Should not write synchronously before flush.
    assert.equal(memoryStorage.get(DEBUG_LOGS_KEY), before);

    await flushDebugLogs();
    const store = await loadDebugLogs();

    assert.equal(store.popup?.length, 1);
    assert.equal(store.perf?.length, 1);
    assert.equal(store.popup[0].message, 'rendered in 5 ms');
    assert.deepEqual(store.popup[0].data, { renderMs: 5 });
  });

  it('caps each tag at 100 entries keeping the newest entries', async () => {
    for (let i = 0; i < 120; i++) {
      appendDebugLog('cap-test', `entry-${i}`);
    }
    await flushDebugLogs();
    const store = await loadDebugLogs();

    assert.equal(store['cap-test']?.length, 100);
    assert.equal(store['cap-test'][0].message, 'entry-20');
    assert.equal(store['cap-test'][99].message, 'entry-119');
  });

  it('clears a single tag without affecting other tags and clears all when omitted', async () => {
    appendDebugLog(['a', 'b'], 'hello');
    await flushDebugLogs();

    const afterSingle = await clearDebugLogs('a');
    assert.equal(afterSingle.a, undefined);
    assert.equal(afterSingle.b?.length, 1);

    const afterAll = await clearDebugLogs();
    assert.deepEqual(afterAll, {});
  });
});
