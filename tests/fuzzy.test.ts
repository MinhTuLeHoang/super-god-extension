import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { filterAndRankFeatures, normalizeText } from '../src/shell/palette/fuzzy.ts';

const MOCK_FEATURES = [
  {
    id: 'auto-click',
    title: 'Auto Click',
    subtitle: 'Floating multi-target auto clicker with adaptive CPS limit',
    category: 'tool',
    keywords: ['auto', 'click', 'tap', 'macro', 'tu dong', 'bam'],
    icon: 'cursor',
    color: '#10b981',
    mode: 'instant-action',
  },
  {
    id: 'auto-login',
    title: 'Auto Login',
    subtitle: 'Auto-click SSO login & @vng account',
    category: 'tool',
    keywords: ['login', 'sso', 'microsoft', 'vng', 'zalopay'],
    icon: 'bolt',
    color: '#06b6d4',
    mode: 'popup-view',
  },
  {
    id: 'ocr',
    title: 'OCR Scanner',
    subtitle: 'Extract text from pasted, uploaded, or screen-captured images',
    category: 'tool',
    keywords: ['ocr', 'scan', 'text', 'image', 'capture', 'screen', 'doc chu', 'quet'],
    icon: 'ocr',
    color: '#f472b6',
    mode: 'popup-view',
  },
  {
    id: 'qr-generator',
    title: 'QR Generator',
    subtitle: 'Auto-generate QR codes offline in a Web Worker',
    category: 'tool',
    keywords: ['qr', 'qrcode', 'barcode', 'link', 'url', 'ma qr', 'tao qr'],
    icon: 'qr',
    color: '#38bdf8',
    mode: 'popup-view',
  },
  {
    id: 'quick-note',
    title: 'Quick Note',
    subtitle: 'Capture ideas fast with local-first storage',
    category: 'note',
    keywords: ['note', 'write', 'capture', 'idea', 'memo', 'ghi chu', 'nhap', 'luu y'],
    icon: 'note',
    color: '#00f3ff',
    mode: 'popup-view',
  },
  {
    id: 'search-screen',
    title: 'Search Screen',
    subtitle: 'Multi-term on-page search with case sensitivity and custom highlights',
    category: 'action',
    keywords: ['search', 'find', 'ctrl f', 'cmd f', 'multi', 'case sensitive', 'highlight', 'tim kiem'],
    icon: 'search',
    color: '#00f3ff',
    mode: 'instant-action',
  },
  {
    id: 'settings',
    title: 'Settings',
    subtitle: 'Configure extension preferences and manage local storage',
    category: 'system',
    keywords: ['settings', 'config', 'preferences', 'storage', 'clear', 'cai dat', 'cau hinh'],
    icon: 'settings',
    color: '#a855f7',
    mode: 'popup-view',
  },
  {
    id: 'sort-tabs',
    title: 'Sort All Tabs',
    subtitle: 'Sort tabs across every window by URL',
    category: 'tab',
    keywords: ['sort', 'tab', 'window', 'organize', 'clean', 'sap xep'],
    icon: 'grid',
    color: '#f59e0b',
    mode: 'instant-action',
  },
];

describe('normalizeText', () => {
  it('strips Vietnamese diacritics, converts d-stroke, lowercases, and trims', () => {
    assert.equal(normalizeText('  Đăng nhập Tìm kiếm  '), 'dang nhap tim kiem');
    assert.equal(normalizeText('OCR Scanner'), 'ocr scanner');
  });
});

describe('filterAndRankFeatures', () => {
  const now = Date.now();
  const heavyFrecency = {
    ocr: { count: 200, lastUsed: now },
    settings: { count: 150, lastUsed: now },
    'auto-login': { count: 5, lastUsed: now },
  };

  it('does not match unrelated subtitles via subsequence for "ocr"', () => {
    const ids = filterAndRankFeatures(MOCK_FEATURES, 'ocr', heavyFrecency, []).map((f) => f.id);
    assert.deepEqual(ids, ['ocr']);
  });

  it('ranks exact prefix "Sear" above heavily used items', () => {
    const ids = filterAndRankFeatures(MOCK_FEATURES, 'Sear', heavyFrecency, []).map((f) => f.id);
    assert.deepEqual(ids, ['search-screen']);
  });

  it('handles adjacent transposition typos via Damerau-Levenshtein', () => {
    const ids = filterAndRankFeatures(MOCK_FEATURES, 'orc', {}, []).map((f) => f.id);
    assert.equal(ids[0], 'ocr');
  });

  it('matches Vietnamese keywords without diacritics', () => {
    const ids = filterAndRankFeatures(MOCK_FEATURES, 'tìm kiếm', {}, []).map((f) => f.id);
    assert.deepEqual(ids, ['search-screen']);
  });

  it('matches exact substrings in subtitles', () => {
    const ids = filterAndRankFeatures(MOCK_FEATURES, 'on-page', {}, []).map((f) => f.id);
    assert.deepEqual(ids, ['search-screen']);
  });

  it('filters by category prefixes (>, @, #)', () => {
    assert.deepEqual(
      filterAndRankFeatures(MOCK_FEATURES, '>', {}, []).map((f) => f.id),
      ['search-screen'],
    );
    assert.deepEqual(
      filterAndRankFeatures(MOCK_FEATURES, '@', {}, []).map((f) => f.id),
      ['quick-note'],
    );
    assert.deepEqual(
      filterAndRankFeatures(MOCK_FEATURES, '#', {}, []).map((f) => f.id),
      ['sort-tabs'],
    );
  });

  it('keeps pinned items first when query is empty', () => {
    const ids = filterAndRankFeatures(MOCK_FEATURES, '', heavyFrecency, ['quick-note']).map(
      (f) => f.id,
    );
    assert.equal(ids[0], 'quick-note');
  });
});
