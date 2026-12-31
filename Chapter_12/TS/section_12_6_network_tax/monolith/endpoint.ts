import type { MockBlogDatabase } from "./mockDatabase.js";
import { DatabaseException } from "./mockDatabase.js";

export class NotFoundException extends Error {
  constructor(blogId: number) {
    super("Blog post with id " + blogId + " was not found.");
    this.name = "NotFoundException";
  }
}

export class MonolithBlogEndpoint {
  private readonly _db: MockBlogDatabase;

  constructor(db: MockBlogDatabase) {
    this._db = db;
  }

  getBlogDetails(blogId: number) {
    try {
      const details = this._db.getBlogDetails(blogId, 5);
      if (!details) throw new NotFoundException(blogId);
      return details;
    } catch (ex) {
      if (ex instanceof DatabaseException) {
        console.error("Database unavailable.");
        throw ex;
      }
      throw ex;
    }
  }
}
