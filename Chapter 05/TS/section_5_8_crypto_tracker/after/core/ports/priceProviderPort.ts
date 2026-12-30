/**
 * PORT – Defines "What" we need (lives in Core).
 * A TypeScript interface defines the price contract that each adapter must satisfy.
 */
interface PriceProviderPort {
  getBitcoinPrice(): Promise<number>;
}

export type { PriceProviderPort as default };
