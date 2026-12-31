import requests
from tenacity import retry, retry_if_exception, stop_after_attempt, wait_exponential
from ...core.ports.payment_gateway import PaymentGateway


def _is_transient(error: BaseException) -> bool:
    if isinstance(error, (requests.exceptions.Timeout, requests.exceptions.ConnectionError)):
        return True
    if isinstance(error, requests.exceptions.HTTPError) and error.response is not None:
        return error.response.status_code == 429 or 500 <= error.response.status_code < 600
    return False


class FlakyPaymentsPaymentAdapter(PaymentGateway):
    """
    THE INFRASTRUCTURE ADAPTER (The Implementation):
    
    ARCHITECTURAL CRITIQUE:
    1. OBSERVABILITY: We log every failure and the specific 
       backoff duration. This prevents "Silent Failures" 
       and makes the system's struggle visible to the operator.
    * 2. FAIL-FAST: The retry policy is encapsulated here. When 
       the retry budget is spent, tenacity reraises the last error
       instantly, allowing the Orchestrator to pivot to Plan B.
    """

    # --- THE PHYSICAL POLICY CONSTANTS (The SLA) ---
    CONNECT_TIMEOUT_SEC = 2
    READ_TIMEOUT_SEC = 8
    MAX_RETRIES = 5
    BACKOFF_MIN_SEC = 2
    BACKOFF_MAX_SEC = 10
    BACKOFF_FACTOR = 2

    def __init__(self, base_url: str = "https://api.flakypayments.com", *, post=requests.post):
        self.base_url = base_url
        self._post = post

    # THE RESILIENCE SHIELD
    @retry(
        stop=stop_after_attempt(MAX_RETRIES + 1),
        retry=retry_if_exception(_is_transient),
        wait=wait_exponential(multiplier=BACKOFF_MIN_SEC, min=BACKOFF_MIN_SEC, max=BACKOFF_MAX_SEC),
        before_sleep=lambda retry_state: FlakyPaymentsPaymentAdapter._log_retry_callback(retry_state),
        reraise=True
    )
    def charge(self, amount: float, order_id: str, idempotency_key: str) -> bool:
        print(f"      [Infrastructure Adapter] Attempting FlakyPayments Charge for {order_id}...")
        
        # A normal decline returns False. Transient failures raise and can be retried.
        response = self._post(
            f"{self.base_url}/charge",
            json={"amount": amount, "order_id": order_id},
            headers={"Idempotency-Key": idempotency_key},
            timeout=(self.CONNECT_TIMEOUT_SEC, self.READ_TIMEOUT_SEC)
        )
        if 400 <= response.status_code < 500 and response.status_code != 429:
            return False
        response.raise_for_status()
        return True

    @staticmethod
    def _log_retry_callback(retry_state):
        """Helper to route tenacity state to our formatted print statements."""
        # Accessing constants via the class reference
        attempt = retry_state.attempt_number
        ex = retry_state.outcome.exception()
        
        print(f"      [Retry Shield] Attempt {attempt} failed: {ex}.")
        
        # before_sleep runs only when Tenacity has scheduled another attempt.
        delay_ms = int(retry_state.next_action.sleep * 1000)
        print(f"      [Retry Shield] Backing off {delay_ms}ms...")
