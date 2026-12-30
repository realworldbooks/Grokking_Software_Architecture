/// ARCHITECTURAL NOTE: The Anemic Domain Model.
/// This class is merely a "data bag." It violates encapsulation because
/// These public, mutable TypeScript fields allow external functions to mutate these properties directly.
class Order {
  id: number;
  total: number;
  customerEmail: string;
  constructor() {
    this.id = 0;
    this.total = 0.0;
    this.customerEmail = "";
  }
}

/// ARCHITECTURAL NOTE: The Mock Database Context.
/// This mimics a direct ORM context (like Sequelize or Prisma), demonstrating
/// how persistence logic is often leaked directly into the Express route.
class MyDbContext {
  customers: { id: number; type: string; email: string }[];
  items: { id: number; name: string; price: number }[];
  orders: Order[];
  constructor() {
    this.customers = [{ id: 1, type: "Gold", email: "a@b.com" }];
    this.items = [
      { id: 1, name: "Laptop", price: 100.0 },
      { id: 2, name: "Mouse", price: 50.0 },
    ];
    this.orders = [];
  }

  saveChanges() {
    // Simulates committing a transaction to the DB
  }
}

class SmtpEmailService {
  send(email: string, message: string) {
    console.log(`Email sent to ${email}`);
  }
}

export { Order, MyDbContext, SmtpEmailService };
