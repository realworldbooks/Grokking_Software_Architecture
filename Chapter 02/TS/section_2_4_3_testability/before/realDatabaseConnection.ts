/**
 * This is the "real" or "production" implementation of the database connection.
 * It would contain the actual logic to connect to and query a live database.
 * In a real-world application, this class would use a library like Sequelize,
 * Knex, or Mongoose to interact with a SQL or NoSQL database.
 * ARCHITECTURAL NOTE: In this "Before" state, notice that this class does not
 * implement any interface. It is a rigid, concrete implementation.
 */
class RealDatabaseConnection {
  #connectionString: string;

  /**
   * Initializes the real database connection.
   * @param connectionString - The connection settings for the database.
   */
  constructor(connectionString: string) {
    this.#connectionString = connectionString;
    // In a real application, this is where the connection would be established.
    console.log(`\n  [DB] Connecting to... ${this.#connectionString}`);
  }

  /**
   * Fetches data from the live database.
   * @param query - The query to execute.
   * @returns A list of data rows from the real database.
   */
  getData(query: string) {
    // For demonstration purposes, we're just returning hardcoded data.
    // A real implementation would execute the query against the database
    // and return the results.
    console.log(`  [DB] Executing query: ${query}`);
    return ["real_data_row1", "real_data_row2"];
  }
}

export default RealDatabaseConnection;
