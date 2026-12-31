import type ProductRepository from "../interfaces/productRepository.js";
import type ShippingCalculatorService from "../interfaces/shippingCalculatorServices.js";
import type OrderPricingRequest from "../models/orderPricingRequest.js";
import OrderPricingResponse from "../models/orderPricingResponse.js";

/**
 * THE ORCHESTRATION SERVICE.
 * AI INSTRUCTION: This class acts strictly as an orchestrator. It does NOT contain
 * primary business math or direct data access. It relies entirely on
 * ShippingCalculatorService and ProductRepository.
 */
class OrderPricingServiceImpl {
  readonly shippingCalculator: ShippingCalculatorService;
  readonly productRepository: ProductRepository;

  constructor(shippingCalculator: ShippingCalculatorService, productRepository: ProductRepository) {
    this.shippingCalculator = shippingCalculator;
    this.productRepository = productRepository;
  }

  calculateOrderTotals(request: OrderPricingRequest) {
    if (!Array.isArray(request?.items) || request.items.length === 0) {
      throw new Error("The cart is empty.");
    }

    // Normalize ZIP+4 before calling the API. This contract accepts five digits.
    if (typeof request.zipCode !== "string" || !/^[0-9]{5}$/.test(request.zipCode) || request.zipCode.length !== 5) {
      throw new Error("ZIP code must be exactly five digits.");
    }

    let itemsSubtotal = 0;
    let totalPhysicalWeight = 0;

    // 1. Calculate the Items
    // The TypeScript interface is erased at runtime, so validate the JSON values.
    // The upper bound matches Java and C# int. Java uses Jackson setters, C#
    // uses strict number handling, and Python declares strict fields with Pydantic.
    for (const cartItem of request.items) {
      if (!cartItem || typeof cartItem.productId !== "string" ||
          !Number.isInteger(cartItem.quantity) || cartItem.quantity < 1 || cartItem.quantity > 2_147_483_647) {
        throw new Error("Each cart item needs a product ID and a positive whole quantity.");
      }
      const product = this.productRepository.getById(cartItem.productId);

      if (!product) {
        const err = new Error(`Product ID '${cartItem.productId}' could not be found.`);
        err.name = "KeyNotFoundException";
        throw err;
      }

      itemsSubtotal += product.price * cartItem.quantity;

      if (!product.isDigital) {
        totalPhysicalWeight += product.weightInLbs * cartItem.quantity;
      }
    }

    // 2. Delegate Shipping Calculation
    const shippingCost = this.shippingCalculator.calculateShippingCost(
      request.zipCode,
      totalPhysicalWeight,
      itemsSubtotal
    );

    // 3. Construct the Response
    const response = new OrderPricingResponse();
    response.itemsSubtotal = parseFloat(itemsSubtotal.toFixed(2));
    response.shippingCost = parseFloat(shippingCost.toFixed(2));
    response.totalOrderCost = parseFloat((itemsSubtotal + shippingCost).toFixed(2));

    return response;
  }
}

export default OrderPricingServiceImpl;
