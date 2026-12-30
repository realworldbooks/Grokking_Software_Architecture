import type { StorageProvider } from "../services/userService.js";
import { of, throwError } from "rxjs";

/**
 * THE STATELESS ADAPTER (Cloud Native Design):
 * TEACHING NOTE:
 * This adapter moves the "state" out of the individual web servers and into
 * a centralized, external location (simulating Amazon S3).
 * Because our UserService relies on Dependency Injection, we can swap
 * from the fragile LocalStorage to this robust Cloud provider without
 * changing a single line of our business logic!
 * We use the `of()` operator from RxJS to create an Observable that
 * instantly emits our simulated S3 data and then completes the stream.
 */

// This Map acts as our "External Cloud". Because it lives outside the class instance,
// any server that instantiates this provider will access the exact same data store.
const s3BucketSimulator = new Map<string, string>();

export class SimulatedCloudStorageProvider implements StorageProvider {
  readonly bucketName: string;

  /**
   * @param bucketName - The name of the central cloud bucket.
   */
  constructor(bucketName: string) {
    this.bucketName = bucketName;
    // In real life, you would initialize the AWS SDK S3 client here.
  }

  /**
   * Saves data to the centralized cloud bucket.
   * @param fileName - The name of the stored file.
   * @param data - The file contents.
   * @returns A stream that completes after the file is saved.
   */
  save(fileName: string, data: string) {
    const s3Key = `${this.bucketName}/${fileName}`;
    s3BucketSimulator.set(s3Key, data);

    // Return an empty observable that completes immediately
    return of(void 0);
  }

  /**
   * Retrieves data from the centralized cloud bucket.
   * @param fileName - The name of the stored file.
   * @returns A stream that emits the file contents.
   */
  get(fileName: string) {
    const s3Key = `${this.bucketName}/${fileName}`;

    const data = s3BucketSimulator.get(s3Key);
    if (data === undefined) {
      return throwError(() => new Error(`404 Not Found in S3 Bucket: ${s3Key}`));
    }

    return of(data);
  }
}
