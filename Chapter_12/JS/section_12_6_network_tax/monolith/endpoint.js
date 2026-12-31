import { DatabaseException } from "./mockDatabase.js";

export class NotFoundException extends Error {
  constructor(blogId) { super("Blog post with id " + blogId + " was not found."); this.name = "NotFoundException"; }
}

export class MonolithBlogEndpoint {
  constructor(db) { this._db = db; }

  getBlogDetails(blogId) {
    try {
      const details = this._db.getBlogDetails(blogId, 5);
      if (!details) throw new NotFoundException(blogId);
      return details;
    } catch (ex) {
      if (ex instanceof DatabaseException) { console.error("Database unavailable."); throw ex; }
      throw ex;
    }
  }
}
