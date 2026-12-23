import type { FeatureCategory, FeatureManifest } from '@/registry/types';

const PREFIX_CATEGORY_MAP: Record<string, FeatureCategory> = {
  '>': 'action',
  '@': 'note',
  '#': 'tab',
};

/**
 * Strips Vietnamese diacritics, converts đ/Đ -> d, and lowercases.
 */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .trim();
}

/**
 * Damerau-Levenshtein distance (supports insertion, deletion, substitution, and adjacent swap).
 */
function editDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[m][n];
}

interface ScoreOptions {
  allowSubsequence: boolean;
  allowEditDistance: boolean;
}

/**
 * Typo-tolerant fuzzy score on normalized strings.
 * Combines exact prefix/word-start/substring, optional ordered subsequence,
 * and optional Damerau-Levenshtein matching.
 */
function scoreText(q: string, rawTarget: string, opts: ScoreOptions): number {
  if (!q) return 1;
  const t = normalizeText(rawTarget);
  if (!t) return 0;

  // 1. Exact prefix, word-start, or substring match
  const exactIdx = t.indexOf(q);
  if (exactIdx === 0) return 100 + q.length;
  if (exactIdx > 0) {
    const isWordStart = t[exactIdx - 1] === ' ';
    return (isWordStart ? 80 : 60) + q.length - exactIdx * 0.2;
  }

  // 2. Ordered subsequence match (e.g. "qn" -> "quick note")
  if (opts.allowSubsequence) {
    let qi = 0;
    let seqScore = 0;
    let consecutive = 0;

    for (let ti = 0; ti < t.length && qi < q.length; ti++) {
      if (t[ti] === q[qi]) {
        consecutive += 1;
        seqScore += 5 + consecutive * 3;
        qi++;
      } else {
        consecutive = 0;
      }
    }

    if (qi === q.length) return seqScore;
  }

  // 3. Typo-tolerant edit distance match against full target or individual words
  if (!opts.allowEditDistance || q.length < 3) return 0;

  const maxDist = q.length < 5 ? 1 : 2;
  let bestScore = 0;

  for (const cand of [t, ...t.split(' ')]) {
    if (!cand || Math.abs(cand.length - q.length) > maxDist) continue;
    const dist = editDistance(q, cand);
    if (dist <= maxDist) bestScore = Math.max(bestScore, 45 - dist * 12, 10);
  }

  return bestScore;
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
  const query = normalizeText(categoryFilter ? trimmed.slice(1) : trimmed);

  const pinnedSet = new Set(pinnedIds);
  const now = Date.now();

  const scored: Array<{ item: FeatureManifest; score: number }> = [];

  for (const item of features) {
    if (categoryFilter && item.category !== categoryFilter) continue;

    let matchScore = 1;
    if (query) {
      const titleScore =
        scoreText(query, item.title, { allowSubsequence: true, allowEditDistance: true }) * 2;
      const subScore =
        query.length >= 2
          ? scoreText(query, item.subtitle, { allowSubsequence: false, allowEditDistance: false }) *
            0.8
          : 0;
      let kwScore = 0;
      for (const kw of item.keywords) {
        const s =
          scoreText(query, kw, { allowSubsequence: false, allowEditDistance: true }) * 1.4;
        if (s > kwScore) kwScore = s;
      }
      matchScore = Math.max(titleScore, subScore, kwScore);
      if (matchScore <= 0) continue;
    }

    const freq = frecencyMap[item.id];
    const recencyHours = freq ? Math.max(1, (now - freq.lastUsed) / 3_600_000) : 9999;
    const rawFrecency = freq ? Math.log1p(freq.count) * 4 + 6 / recencyHours : 0;
    // Cap frecency during search so usage history only breaks ties instead of outranking exact matches
    const frecencyBoost = query ? Math.min(18, rawFrecency) : rawFrecency;
    const pinBoost = !query && pinnedSet.has(item.id) ? 500 : 0;

    scored.push({
      item,
      score: matchScore + frecencyBoost + pinBoost,
    });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.item);
}
