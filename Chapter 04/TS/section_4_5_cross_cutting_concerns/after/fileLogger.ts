/**
 * A concrete implementation of the logging protocol.
 */
class FileLogger {
  log(message: string) {
    console.log(`(AFTER_LOGGER) File Log: ${message}`);
  }
}
export default FileLogger;
