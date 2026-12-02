export function normalizeOcrText(text: string): string {
  return text.replace(/\r\n/g, '\n').replace(/[ \t]+/g, ' ').trim();
}

export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  let prev = new Int32Array(n + 1);
  let curr = new Int32Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= n; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }

  return prev[n];
}

export function computeCharAccuracy(expected: string, actual: string): number {
  const exp = normalizeOcrText(expected);
  const act = normalizeOcrText(actual);
  if (!exp && !act) return 100;
  if (!exp) return 0;
  const dist = levenshteinDistance(exp, act);
  const acc = Math.max(0, 1 - dist / Math.max(exp.length, act.length));
  return Math.round(acc * 1000) / 10;
}

export function isExactMatch(expected: string, actual: string): boolean {
  return normalizeOcrText(expected) === normalizeOcrText(actual);
}

export function countPatternMatches(
  expected: string,
  actual: string,
  pattern: RegExp,
): { expectedCount: number; matchedCount: number } {
  const expMatches = expected.match(pattern) ?? [];
  if (expMatches.length === 0) return { expectedCount: 0, matchedCount: 0 };
  const actMatches = actual.match(pattern) ?? [];
  return {
    expectedCount: expMatches.length,
    matchedCount: Math.min(expMatches.length, actMatches.length),
  };
}
