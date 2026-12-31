class PortfolioManager {
  bitcoinCount: number;

  constructor() {
    this.bitcoinCount = 0;
  }

  addBitcoin(amount: number) {
    this.bitcoinCount += amount;
  }

  async calculateTotalValue() {
    console.log("Fetching live price from CoinGecko...");
    try {
      // ARCHITECTURAL VIOLATION: Business logic knows about HTTP and URLs
      const response = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd", { signal: AbortSignal.timeout(5000) });

      if (!response.ok) {
        // If the API rate limits us, we catch it here instead of crashing Node
        console.log(
          `[WARNING] API Rate Limit hit (Status: ${response.status}). Using the demonstration fallback.`
        );
        return this.bitcoinCount * 65000.0; // Fake fallback price
      }

      const data: unknown = await response.json();
      if (
        !data ||
        typeof data !== "object" ||
        !("bitcoin" in data) ||
        !data.bitcoin ||
        typeof data.bitcoin !== "object" ||
        !("usd" in data.bitcoin) ||
        typeof data.bitcoin.usd !== "number" ||
        !Number.isFinite(data.bitcoin.usd) ||
        data.bitcoin.usd <= 0
      ) {
        throw new Error("Price response is missing a positive bitcoin.usd value.");
      }
      return this.bitcoinCount * data.bitcoin.usd;
    } catch (error) {
      // Because the Domain is mixed with Infrastructure,
      // network errors pollute the business logic.
      console.log(
        `[CRITICAL ERROR] Network failed: ${error instanceof Error ? error.message : String(error)}. Using the demonstration fallback.`
      );
      return this.bitcoinCount * 65000.0; // Fake fallback price
    }
  }
}

export default PortfolioManager;
