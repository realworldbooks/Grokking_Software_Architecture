import ShoppingCart from "./shoppingCart.js";
import CartItem from "./cartItem.js";

/**
 * Demonstrates the optimized ShoppingCart logic.
 */
class Demo {
  static run() {
    console.log("--- Maintainability: Shopping Cart (AFTER) ---");
    console.log("Notice how easy it is to read the decomposed processOrder() method.\n");

    const cart = [new CartItem("Laptop", 1000.0), new CartItem("Mouse", 50.0)];

    const cartSystem = new ShoppingCart();
    console.log(cartSystem.processOrder(cart));
    console.log("\n-----------------------------------------");
  }
}

export { Demo };
