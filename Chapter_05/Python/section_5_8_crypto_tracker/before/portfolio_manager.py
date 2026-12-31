import math
import urllib.request
import json

class PortfolioManager:
    """
    THE CORE (Tightly Coupled).
    This class is an architectural liability. It cannot be tested 
    without reaching out into the 'Chaotic Outside World'.
    """

    def calculate_total_value(self, btc_amount: float) -> float:
        """Calculates the total USD value of a Bitcoin balance."""
        
        # VIOLATION 1: Hard-coded network dependency.
        # This ties our business logic directly to the network interface.
        req = urllib.request.Request(
            "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd",
            headers={"User-Agent": "Python App"}
        )

        try:
            with urllib.request.urlopen(req, timeout=5) as response:
                json_data = response.read()
                
                # VIOLATION 2: The logic is tangled with a specific external JSON format.
                price_data = json.loads(json_data)
                current_price = price_data["bitcoin"]["usd"]
                if type(current_price) not in (int, float) or not math.isfinite(current_price) or current_price <= 0:
                    raise ValueError("Missing positive Bitcoin price.")
                
                return btc_amount * current_price
        except (OSError, KeyError, TypeError, ValueError) as e:
            # VIOLATION 3: The domain itself handles infrastructure failures and fallback pricing.
            print(f"[Price] Using the demonstration fallback (65,000 USD/BTC): {e}")
            return btc_amount * 65_000