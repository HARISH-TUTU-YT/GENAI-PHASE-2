/**
 * utils/fuzzyMatch.js
 * Levenshtein-distance-based fuzzy matching utility.
 */

/**
 * Compute Levenshtein distance between two strings.
 * @param {string} a
 * @param {string} b
 * @returns {number} edit distance
 */
export function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  // Create a 2D matrix
  const dp = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}

/**
 * Normalised similarity score between 0 and 1.
 * 1 = identical, 0 = completely different.
 * @param {string} a
 * @param {string} b
 * @returns {number}
 */
export function similarity(a, b) {
  if (!a && !b) return 1;
  if (!a || !b) return 0;
  const maxLen = Math.max(a.length, b.length);
  return (maxLen - levenshtein(a, b)) / maxLen;
}

/**
 * Find the best-matching keyword entry given an input word.
 * @param {string} word - single word to match
 * @param {string[]} keywords - list of candidate keywords
 * @param {number} threshold - minimum similarity score (0-1)
 * @returns {{ keyword: string, score: number } | null}
 */
export function bestKeywordMatch(word, keywords, threshold = 0.70) {
  let best = null;
  let bestScore = 0;

  for (const kw of keywords) {
    const score = similarity(word.toLowerCase(), kw.toLowerCase());
    if (score > bestScore) {
      bestScore = score;
      best = kw;
    }
  }

  return bestScore >= threshold ? { keyword: best, score: bestScore } : null;
}
