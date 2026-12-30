import type { DatabaseConnection } from "./reportGenerator.js";
/**
 * This is the "real" or "production" implementation of the database connection.
 * It would contain the actual logic to connect to and query a live database.
 * ARCHITECTURAL NOTE: TypeScript checks the DatabaseConnection contract at compile time.
 * This class satisfies it by providing a getData() method.
 */
class RealDatabaseConnection implements DatabaseConnection {
  #connectionString: string;

  /**
   * @param connectionString - The connection settings for the database.
   */
  constructor(connectionString: string) {
    this.#connectionString = connectionString;
    console.log(`\n  [DB] Connecting to... ${this.#connectionString}`);
  }

  /**
   * Fetches data from the live database.
   * @param query - The query to execute.
   * @returns The matching database rows.
   */
  getData(query: string) {
    console.log(`  [DB] Executing query: ${query}`);
    return ["real_data_row1", "real_data_row2"];
  }
}

export default RealDatabaseConnection;
