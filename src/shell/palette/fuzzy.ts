import type { FeatureCategory, FeatureManifest } from '@/registry/types';

const PREFIX_CATEGORY_MAP: Record<string, FeatureCategory> = {
  '>': 'action',
  '@': 'note',
  '#': 'tab',
};

/**
 * Fast fuzzy score: returns > 0 if all query chars appear in order in target.
 * Higher score = tighter / earlier match.
 */
function scoreText(query: string, target: string): number {
  if (!query) return 1;
  const q = query.toLowerCase();
  const t = target.toLowerCase();

  const exactIdx = t.indexOf(q);
  if (exactIdx === 0) return 100 + q.length;
  if (exactIdx > 0) return 60 + q.length - exactIdx * 0.2;

  let qi = 0;
  let score = 0;
  let consecutive = 0;

  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      consecutive += 1;
      score += 5 + consecutive * 3;
      qi++;
    } else {
      consecutive = 0;
    }
  }

  return qi === q.length ? score : 0;
}

export function filterAndRankFeatures(
  features: FeatureManifest[],
  rawQuery: string,
  frecencyMap: Record<string, { count: number; lastUsed: number }>,
  pinnedIds: string[],
): FeatureManifest[] {
  const trimmed = rawQuery.trim();
  const prefixChar = trimmed[0];
  const categoryFilter = PREFIX_CATEGORY_MAP[prefixChar];
  const query = categoryFilter ? trimmed.slice(1).trim() : trimmed;

  const pinnedSet = new Set(pinnedIds);
  const now = Date.now();

  const scored: Array<{ item: FeatureManifest; score: number }> = [];

  for (const item of features) {
    if (categoryFilter && item.category !== categoryFilter) continue;

    let matchScore = 1;
    if (query) {
      const titleScore = scoreText(query, item.title) * 2;
      const subScore = scoreText(query, item.subtitle);
      let kwScore = 0;
      for (const kw of item.keywords) {
        const s = scoreText(query, kw) * 1.4;
        if (s > kwScore) kwScore = s;
      }
      matchScore = Math.max(titleScore, subScore, kwScore);
      if (matchScore <= 0) continue;
    }

    const freq = frecencyMap[item.id];
    const recencyHours = freq ? Math.max(1, (now - freq.lastUsed) / 3_600_000) : 9999;
    const frecencyBoost = freq ? freq.count * 4 + 20 / recencyHours : 0;
    const pinBoost = !query && pinnedSet.has(item.id) ? 500 : 0;

    scored.push({
      item,
      score: matchScore + frecencyBoost + pinBoost,
    });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.item);
}
