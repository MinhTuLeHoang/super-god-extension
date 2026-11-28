export type SwRequest = {
  type: 'EXECUTE_ACTION';
  actionId: string;
  payload?: unknown;
};

export interface SwResponse<T = unknown> {
  ok: boolean;
  message?: string;
  data?: T;
}

export async function sendSwMessage<T = unknown>(message: SwRequest): Promise<SwResponse<T>> {
  if (typeof chrome === 'undefined' || !chrome.runtime?.sendMessage) {
    throw new Error('Chrome runtime is not available');
  }
  return (await chrome.runtime.sendMessage(message)) as SwResponse<T>;
}
