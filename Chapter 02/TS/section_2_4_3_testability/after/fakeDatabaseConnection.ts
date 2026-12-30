import type { DatabaseConnection } from "./reportGenerator.js";
/**
 * This is a "Fake" or "Mock" implementation of our database connection.
 * It's a "Test Double," a stand-in for the real thing used exclusively
 * in a testing context. It returns predictable, hardcoded data so we
 * can verify the behavior of the ReportGenerator in isolation.
 */
class FakeDatabaseConnection implements DatabaseConnection {
  /**
   * Returns a predictable list of strings for testing.
   * @param query - The query the test double answers with fixed rows.
   * @returns Predictable rows for the test.
   */
  getData(query: string) {
    // For our test, we'll just return a list with a known number of items (3).
    return ["fake_row1", "fake_row2", "fake_row3"];
  }
}

export default FakeDatabaseConnection;
