import type PriceProviderPort from "../../core/ports/priceProviderPort.js";

/**
 * ADAPTER 1: The "Airplane Mode" / Test Adapter.
 */
class FakePriceProvider implements PriceProviderPort {
  readonly fixedPrice: number;

  constructor(fixedPrice = 50000) {
    this.fixedPrice = fixedPrice;
  }

  async getBitcoinPrice() {
    return this.fixedPrice;
  }
}

export default FakePriceProvider;
