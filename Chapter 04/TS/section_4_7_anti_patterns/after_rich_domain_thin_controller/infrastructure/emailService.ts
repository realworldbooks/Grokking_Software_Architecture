import type Order from "../domain/models/order.js";

/**
 * Simulates sending an order confirmation email via SMTP.
 * This standalone example takes an Order. The wired adapter in repositories.ts implements EmailService.send().
 */
class SmtpEmailService {
  sendOrderConfirmation(order: Order) {
    const customerName = order.customerEmail;
    const totalPrice = order.totalPrice;

    // In a real system, you would connect to an SMTP server
    // and send a formatted email.
    console.log("---");
    console.log("Connecting to SMTP server...");
    console.log(`Sending email to ${customerName}:`);
    console.log("Subject: Your Order Confirmation");
    console.log(`Body: Thank you for your order of $${totalPrice.toFixed(2)}.`);
    console.log("Email sent.");
    console.log("---");
  }
}

export { SmtpEmailService };
