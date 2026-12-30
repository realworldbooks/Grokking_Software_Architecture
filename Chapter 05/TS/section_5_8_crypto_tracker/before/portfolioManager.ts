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
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"
      );

      if (!response.ok) {
        // If the API rate limits us, we catch it here instead of crashing Node
        console.log(
          `[WARNING] API Rate Limit hit (Status: ${response.status}). Falling back to cached price.`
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
        typeof data.bitcoin.usd !== "number"
      ) {
        throw new Error("Price response is missing bitcoin.usd.");
      }
      return this.bitcoinCount * data.bitcoin.usd;
    } catch (error) {
      // Because the Domain is mixed with Infrastructure,
      // network errors pollute the business logic.
      console.log(
        `[CRITICAL ERROR] Network failed: ${error instanceof Error ? error.message : String(error)}. Falling back to cached price.`
      );
      return this.bitcoinCount * 65000.0; // Fake fallback price
    }
  }
}

export default PortfolioManager;
