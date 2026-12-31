class OrderResponse {
  readonly orderId: number;
  readonly totalPrice: number;
  readonly customerEmail: string;

  /**
   * THE RESPONSE DTO
   * ARCHITECTURE NOTE: Returns the atomic truth calculated by the domain model.
   */
  constructor(orderId = 0, totalPrice = 0.0, customerEmail = "") {
    this.orderId = orderId;
    this.totalPrice = totalPrice;
    this.customerEmail = customerEmail;
  }
}
export default OrderResponse;
