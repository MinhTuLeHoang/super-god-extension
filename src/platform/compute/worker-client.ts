/**
 * Orthogonal Compute Layer:
 * Runs heavy JS or Rust/WASM workloads in an isolated Dedicated Web Worker
 * and automatically terminates the worker after idle timeout or manual dispose.
 */
export interface WorkerClient<Req, Res> {
  run: (payload: Req) => Promise<Res>;
  dispose: () => void;
}

export function createWorkerClient<Req, Res>(
  createWorker: () => Worker,
  idleTimeoutMs = 15_000,
): WorkerClient<Req, Res> {
  let worker: Worker | null = null;
  let idleTimer: number | undefined;

  const dispose = () => {
    if (idleTimer !== undefined) {
      window.clearTimeout(idleTimer);
      idleTimer = undefined;
    }
    if (worker) {
      worker.terminate();
      worker = null;
    }
  };

  const scheduleDispose = () => {
    if (idleTimer !== undefined) window.clearTimeout(idleTimer);
    if (idleTimeoutMs > 0) {
      idleTimer = window.setTimeout(dispose, idleTimeoutMs);
    }
  };

  const run = (payload: Req): Promise<Res> => {
    if (!worker) {
      worker = createWorker();
    }
    if (idleTimer !== undefined) {
      window.clearTimeout(idleTimer);
      idleTimer = undefined;
    }

    return new Promise<Res>((resolve, reject) => {
      if (!worker) {
        reject(new Error('Worker unavailable'));
        return;
      }

      const handleMessage = (event: MessageEvent<Res>) => {
        cleanup();
        scheduleDispose();
        resolve(event.data);
      };

      const handleError = (err: ErrorEvent) => {
        cleanup();
        dispose();
        reject(new Error(err.message || 'Worker execution failed'));
      };

      const cleanup = () => {
        worker?.removeEventListener('message', handleMessage);
        worker?.removeEventListener('error', handleError);
      };

      worker.addEventListener('message', handleMessage);
      worker.addEventListener('error', handleError);
      worker.postMessage(payload);
    });
  };

  return { run, dispose };
}
