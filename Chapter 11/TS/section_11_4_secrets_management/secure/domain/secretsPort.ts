/**
 * DOMAIN LAYER - Secrets Port (Interface)
 *
 * This defines the contract for retrieving secrets. The application layer
 * depends on this abstraction, not on any specific secrets manager implementation.
 *
 * ARCHITECTURAL NOTE:
 * This is a Port in Hexagonal Architecture. The application core defines
 * WHAT it needs (an interface), and the infrastructure layer provides
 * HOW it's implemented (AWS Secrets Manager, HashiCorp Vault, etc.).
 */

export interface DatabaseCredentials {
  host?: string;
  port?: number;
  database?: string;
  username: string;
  password: string;
}

export interface SecretsPort {
  /**
   * Retrieve database credentials from the secrets manager.
   *
   * This interface abstracts credential retrieval.
   * @param secretName - The name/ARN of the secret to retrieve
   * @returns Database credentials
   * @throws `Error` If the secret doesn't exist or IAM role lacks permission
   */
  getDatabaseCredentials(secretName: string): Promise<DatabaseCredentials>;
}

export class SecretNotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SecretNotFoundError";
  }
}

export class PermissionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PermissionError";
  }
}
