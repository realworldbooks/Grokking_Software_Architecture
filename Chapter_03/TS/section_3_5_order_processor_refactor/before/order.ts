/**
 * A Simple Data Transfer Object (DTO).
 * ARCHITECTURE NOTE: This class is a pure data container. The problem
 * isn't the data itself, but rather that the logic for every single
 * part of the business process is currently being "shovelled" into
 * a single processor class.
 */
class Order {
  readonly items: string[];
  readonly total: number;
  readonly customerEmail: string;

  constructor(items: string[], total: number, customerEmail: string) {
    this.items = items;
    this.total = total;
    this.customerEmail = customerEmail;
  }
}

export default Order;
