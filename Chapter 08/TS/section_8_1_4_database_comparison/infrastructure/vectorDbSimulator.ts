// infrastructure/vectorDbSimulator.ts

/**
 * THE VECTOR WAY (INFRASTRUCTURE LAYER): Math, not Magic.
 * Calculates intent using high-dimensional distance rather than exact spelling.
 */
export class VectorDbSimulator {
  /** Each entry pairs a recipe ID and name with its numeric embedding. */
  readonly vectors: { id: string; vector: number[]; name: string }[];
  constructor() {
    this.vectors = [];
  }

  /**
   * @param id - The unique identifier.
   * @param vector - The embedding to store.
   * @param name - The recipe name.
   */
  upsert(id: string, vector: number[], name: string) {
    this.vectors.push({ id, vector, name });
  }

  /**
   * @param queryVector - The embedding to compare with the stored vectors.
   * @param topK - The maximum number of matches to return.
   * @returns The closest matches in ascending order of distance.
   */
  query(queryVector: number[], topK = 1) {
    // Sort the database by the shortest mathematical distance to the user's query
    const sorted = [...this.vectors].sort((a, b) => {
      return this._getDistance(a.vector, queryVector) - this._getDistance(b.vector, queryVector);
    });

    return sorted.slice(0, topK).map((v) => v.name);
  }

  /**
   * Standard Euclidean Distance: Calculates how far apart the two meanings are
   * @param vec1 - The first embedding.
   * @param vec2 - The second embedding.
   * @returns The Euclidean distance between the two vectors.
   */
  _getDistance(vec1: number[], vec2: number[]) {
    let sum = 0;
    for (let i = 0; i < vec1.length; i++) {
      sum += Math.pow(vec1[i] - vec2[i], 2);
    }
    return Math.sqrt(sum);
  }
}
