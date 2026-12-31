/**
 * Listing 14.5 — Automated Telemetry Quality Gate
 *
 * Book file: com/ecommerce/order/tests/OrderTelemetryQualityGateTests.java (inlined)
 */
import { test } from "node:test";
import assert from "node:assert";
import type { PaymentPort } from "../ports/paymentPort.js";
import { OrderService, orderIdContext } from "../services/orderService.js";

test("checkout should maintain MDC context boundary during execution", () => {
  // Arrange: Intercept interface execution to read thread-local variables
  let capturedOrderId: string | null = null;

  const customInterceptorPort: PaymentPort = {
    process(amount: number) {
      // Read active thread context values mid-transaction
      capturedOrderId = orderIdContext.getStore()?.orderId ?? null;
      return true;
    },
  };

  const service = new OrderService(customInterceptorPort);

  // Act: Trigger the system transaction path
  service.checkout("ord_99812", 75.0);

  // Assert: Context was present mid-transaction
  assert.strictEqual(
    capturedOrderId,
    "ord_99812",
    "Telemetry Gap Error: MDC Context was dropped before crossing the port boundary!"
  );

  // Assert: Ensure clean context teardown to prevent memory leaks
  assert.strictEqual(
    orderIdContext.getStore() ?? null,
    null,
    "Memory Contamination Error: MDC context leaked past the request boundary lifetime!"
  );
});

test("checkout restores an outer context and deferred work retains the checkout ID", async () => {
  let observed: Promise<string | undefined> | undefined;
  const service = new OrderService({
    process() {
      observed = new Promise((resolve) => setImmediate(() => resolve(orderIdContext.getStore()?.orderId)));
      return true;
    },
  });

  orderIdContext.run({ orderId: "outer" }, () => {
    assert.equal(service.checkout("inner", 75), true);
    assert.equal(orderIdContext.getStore()?.orderId, "outer");
  });

  assert.equal(orderIdContext.getStore(), undefined);
  assert.equal(await observed, "inner");
});

test("checkout restores the caller context when the payment port throws", () => {
  const service = new OrderService({ process() { throw new Error("payment failed"); } });
  orderIdContext.run({ orderId: "outer" }, () => {
    assert.throws(() => service.checkout("inner", 75), /payment failed/);
    assert.equal(orderIdContext.getStore()?.orderId, "outer");
  });
  assert.equal(orderIdContext.getStore(), undefined);
});
