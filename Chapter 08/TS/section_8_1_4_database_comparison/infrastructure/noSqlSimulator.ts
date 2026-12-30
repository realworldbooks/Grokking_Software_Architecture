export interface RecipeDocument {
  name: string;
  tags?: string[];
  allergens?: string[];
  prep_time?: number;
}
// infrastructure/noSqlSimulator.ts

/**
 * THE DOCUMENT WAY (INFRASTRUCTURE LAYER): Fast, loose. Like a messy desk.
 * Simulates MongoDB's document storage using standard TypeScript arrays and objects.
 * TYPESCRIPT ARCHITECTURAL NOTE:
 * TypeScript checks the document shape at compile time. The stored value is a plain object.
 * We don't need a special class with a "flexible dictionary" workaround here.
 * You can add optional fields without a database migration. This flexibility is one reason
 * developers choose document databases such as MongoDB for evolving data.
 */
export class NoSqlSimulator {
  /** Each document has a name and can carry optional tags, allergens, and preparation time. */
  readonly collection: RecipeDocument[];
  constructor() {
    this.collection = [];
  }

  /**
   * @param document - The document to store.
   */
  insertOne(document: RecipeDocument) {
    this.collection.push(document);
  }

  /**
   * The naive literal search
   * @param name - The recipe name.
   * @returns The names matching the literal search.
   */
  findByName(name: string): string[] {
    return this.collection.filter((doc) => doc.name === name).map((doc) => doc.name);
  }

  /**
   * Contains Match: Better, but still relies on exact spelling of the tag.
   * @param tag - The exact tag to match.
   * @returns The names of documents containing the requested tag.
   */
  findByTag(tag: string): string[] {
    return this.collection.filter((doc) => doc.tags && doc.tags.includes(tag)).map((doc) => doc.name);
  }
}
