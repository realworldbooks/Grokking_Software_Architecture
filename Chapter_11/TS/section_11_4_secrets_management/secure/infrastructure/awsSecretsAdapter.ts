/**
 * INFRASTRUCTURE LAYER - AWS Secrets Manager Adapter
 *
 * This adapter implements the SecretsPort interface using AWS Secrets Manager.
 * In production, this would connect to the real AWS service. For this demo,
 * we use a local in-memory mock to simulate AWS so the code is fully runnable
 * without AWS credentials.
 */

import {
  type SecretsPort,
  type DatabaseCredentials,
  SecretNotFoundError,
  PermissionError,
} from "../domain/secretsPort.js";

/**
 * ADAPTER: AWS Secrets Manager implementation of SecretsPort.
 *
 * ARCHITECTURAL NOTE:
 * This is the Infrastructure Adapter that implements the Domain Port.
 * It knows HOW to retrieve secrets from AWS, but the application layer
 * only knows THAT it can retrieve secrets (via the interface).
 *
 * SECURITY FEATURES:
 * 1. No hardcoded credentials - uses IAM role from compute platform
 * 2. Short-lived credentials automatically rotated by AWS
 * 3. Least privilege - only reads the specific secret needed
 * 4. Audit trail - all access logged in CloudTrail
 */
export class AwsSecretsManagerAdapter implements SecretsPort {
  readonly region: string;
  private readonly mockSecrets: Map<string, string>;

  /**
   * @param options - Configuration options
   * @param options.region - AWS region (default: us-east-1)
   * @param options.mockSecrets - Optional map of secret names to JSON strings for the demo.
   */
  constructor({
    region = "us-east-1",
    mockSecrets = null,
  }: { region?: string; mockSecrets?: Map<string, string> | null } = {}) {
    this.region = region;

    // For demo purposes, we simulate the AWS Secrets Manager service
    // In production, this would use:
    // import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';
    // this.client = new SecretsManagerClient({ region });
    this.mockSecrets = mockSecrets ?? new Map<string, string>();
  }

  /**
   * Seed a secret into the mock store (simulates AWS console/CLI creating a secret).
   * @param secretName - The secret name
   * @param secretValue - The secret value object
   */
  seedSecret(secretName: string, secretValue: DatabaseCredentials) {
    this.mockSecrets.set(secretName, JSON.stringify(secretValue));
  }

  /**
   * Retrieve database credentials from AWS Secrets Manager.
   *
   * @param secretName - The name/ARN of the secret (e.g., "prod/BillingDatabase/Credentials")
   * @returns Database credentials
   * @throws `SecretNotFoundError` If the secret doesn't exist
   * @throws `PermissionError` If the IAM role lacks permission
   */
  async getDatabaseCredentials(secretName: string): Promise<DatabaseCredentials> {
    // In production, this would be:
    // const command = new GetSecretValueCommand({ SecretId: secretName });
    // const response = await this.client.send(command);
    // const secret = JSON.parse(response.SecretString);

    // Simulate IAM permission check
    const secret = this.mockSecrets.get(secretName);
    if (secret === undefined) {
      // Check if it's an AccessDenied vs NotFound
      if (secretName.includes("Denied")) {
        throw new PermissionError(
          `IAM role lacks permission to access secret '${secretName}'. ` +
            "Grant 'secretsmanager:GetSecretValue' permission."
        );
      }
      throw new SecretNotFoundError(`Secret '${secretName}' not found`);
    }

    const credentials: unknown = JSON.parse(secret);
    if (
      !credentials ||
      typeof credentials !== "object" ||
      !("username" in credentials) ||
      typeof credentials.username !== "string" ||
      !credentials.username.trim() ||
      !("password" in credentials) ||
      typeof credentials.password !== "string" || !credentials.password
    ) {
      throw new Error("Database credentials must include a username and password.");
    }
    return { ...credentials, username: credentials.username, password: credentials.password };
  }
}

/**
 * MOCK IMPLEMENTATION: For unit testing without AWS.
 *
 * This allows developers to test their code without needing AWS credentials.
 * In production, this would be replaced with the real AwsSecretsManagerAdapter.
 */
export class MockSecretsProvider implements SecretsPort {
  private readonly mockSecrets: Map<string, DatabaseCredentials>;

  /**
   * @param mockSecrets - Credentials indexed by secret name.
   */
  constructor(mockSecrets: Map<string, DatabaseCredentials> = new Map()) {
    this.mockSecrets = mockSecrets ?? new Map<string, string>();
  }

  /**
   * Retrieve from mock storage.
   * @param secretName - The name of the secret to retrieve.
   */
  async getDatabaseCredentials(secretName: string): Promise<DatabaseCredentials> {
    const secret = this.mockSecrets.get(secretName);
    if (secret === undefined) {
      throw new SecretNotFoundError(`Mock secret '${secretName}' not found`);
    }
    return secret;
  }
}
