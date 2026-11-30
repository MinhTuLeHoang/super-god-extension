export async function sortAllTabs(): Promise<{ sortedCount: number; windowCount: number }> {
  const tabs = await chrome.tabs.query({});
  const byWindow = new Map<number, chrome.tabs.Tab[]>();

  for (const tab of tabs) {
    if (tab.windowId === undefined) continue;
    const list = byWindow.get(tab.windowId) ?? [];
    list.push(tab);
    byWindow.set(tab.windowId, list);
  }

  let sortedCount = 0;

  for (const [, windowTabs] of byWindow) {
    const sorted = [...windowTabs].sort((a, b) => {
      const urlA = a.url ?? '';
      const urlB = b.url ?? '';
      if (urlA !== urlB) return urlA.localeCompare(urlB);
      return (a.id ?? 0) - (b.id ?? 0);
    });

    for (let i = 0; i < sorted.length; i++) {
      const tab = sorted[i];
      if (tab.id !== undefined && tab.index !== i) {
        await chrome.tabs.move(tab.id, { index: i });
        sortedCount++;
      }
    }
  }

  return { sortedCount, windowCount: byWindow.size };
}
