package com.grokkingsoftwarearchitecture.chapter03.section_3_5_order_processor_refactor.after;

/**
 * SRP SOLUTION: Domain Logic Isolation.
 * * ARCHITECTURE NOTE: This class has one job: validation. It doesn't know 
 * about databases or payment gateways. This makes it incredibly easy to 
 * unit test our business rules without needing mock APIs or databases.
 */
public class OrderValidator {
    public void validate(Order order) {
        System.out.println("  [Validate] Validating order...");
        if (order.items.isEmpty() || !Double.isFinite(order.total) || order.total <= 0) {
            throw new IllegalStateException("Order is invalid.");
        }
    }
}