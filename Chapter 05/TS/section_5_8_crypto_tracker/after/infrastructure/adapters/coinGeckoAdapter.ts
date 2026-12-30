import type PriceProviderPort from "../../core/ports/priceProviderPort.js";
/**
 * ADAPTER: CoinGecko Implementation.
 * Bridges the Domain's PriceProvider port to the real-world API.
 */
class CoinGeckoAdapter implements PriceProviderPort {
  async getBitcoinPrice() {
    try {
      const response = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data: unknown = await response.json();
      if (
        !data ||
        typeof data !== "object" ||
        !("bitcoin" in data) ||
        !data.bitcoin ||
        typeof data.bitcoin !== "object" ||
        !("usd" in data.bitcoin) ||
        typeof data.bitcoin.usd !== "number"
      ) {
        throw new Error("Price response is missing bitcoin.usd.");
      }
      return data.bitcoin.usd;
    } catch (error) {
      console.error(
        `[Adapter] Failed to fetch price: ${error instanceof Error ? error.message : String(error)}`
      );
      // Fallback for the demo if the internet is down
      return 65000;
    }
  }
}

// FIX: Export the class so the Composition Root (demo.ts) can instantiate it!
export default CoinGeckoAdapter;
