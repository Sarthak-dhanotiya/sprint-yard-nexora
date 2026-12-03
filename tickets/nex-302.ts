// [NEX-302] Semantic Vector Caching with Embedding Cosine Similarity
// Acceptance Criteria:
// - Paraphrased queries hit cache with >0.92 similarity score.
// - Cache lookup latency stays below 10ms.

export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}
