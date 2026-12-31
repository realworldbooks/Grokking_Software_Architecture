import { defer, timer } from 'rxjs';
import { retry, tap } from 'rxjs/operators';
import { PaymentGateway } from '../../core/ports/paymentGateway.js';

/**
 * THE INFRASTRUCTURE ADAPTER (The Implementation):
 * * @description
 * This class encapsulates the Physical Resource Policy using RxJS. 
 * It transforms raw network instability into a predictable, shielded stream.
 *
 * ARCHITECTURAL CRITIQUE:
 * 1. POLICY AS DOCUMENTATION: By maintaining these constants, the Adapter 
 * serves as the living documentation for our vendor SLA.
 * * 2. RECOVERY BOUNDARY: The use of 'BACKOFF_FACTOR' and 'MAX_RETRIES' 
 * ensures we don't accidentally DOS our own vendor during a recovery spike.
 * * 3. FAIL-FAST ON EXHAUSTION: We have optimized the retry logic to ensure 
 * that once the retry budget is spent, RxJS propagates the final error immediately
 * instead of backing off one last time. This prevents "Temporal Leakage" 
 * where the system hangs for no reason before failing over to the queue.
 */
export class FlakyPaymentsPaymentAdapter extends PaymentGateway {
    static CONNECT_TIMEOUT_MS = 2000;
    static READ_TIMEOUT_MS = 8000;
    static MAX_RETRIES = 5;
    static MIN_TIMEOUT_MS = 2000;
    static MAX_TIMEOUT_MS = 10000;
    static BACKOFF_FACTOR = 2;

    constructor(baseUrl = "https://api.flakypayments.com") {
        super();
        this.baseUrl = baseUrl;
    }

    /**
     * @override
     * @returns {import('rxjs').Observable<boolean>}
     */
    charge(amount, orderId, idempotencyKey) {
        // Resubscription must start a new request with the same checkout key.
        return defer(() => this._performRawRequest(amount, orderId, idempotencyKey)).pipe(
            retry({
                count: FlakyPaymentsPaymentAdapter.MAX_RETRIES,
                delay: (error, retryCount) => {
                    // This callback runs only when RxJS has scheduled a retry.
                    console.warn(`      [Retry Shield] Attempt ${retryCount} failed: ${error instanceof Error ? error.message : String(error)}.`);


                    const backoff = FlakyPaymentsPaymentAdapter.MIN_TIMEOUT_MS * Math.pow(FlakyPaymentsPaymentAdapter.BACKOFF_FACTOR, retryCount - 1);
                    const delayTime = Math.min(backoff, FlakyPaymentsPaymentAdapter.MAX_TIMEOUT_MS);
                    
                    console.warn(`      [Retry Shield] Backing off ${delayTime}ms...`);
                    
                    return timer(delayTime);
                }
            }),
            tap((paid) => { if (paid) console.log(`      [FlakyPayments Adapter] SUCCESS: Order ${orderId} charged.`); })
        );
    }

    async _performRawRequest(amount, order_id, key) {
        // Simulated failure to test the shield
        throw new Error("FlakyPayments API: Gateway Timeout (504)");
    }
}