import math
import urllib.request
import json
from ...core.ports.price_provider_port import PriceProviderPort

class CoinGeckoAdapter(PriceProviderPort):
    """THE ADAPTER (Production).
    
    Encapsulates messy HTTP calls and 3rd-party JSON shapes.
    This class is the 'Clarity Engineer' for the CoinGecko API.
    """

    def get_bitcoin_price(self) -> float:
        """Fetches the live Bitcoin price from the CoinGecko REST API.
        
        Returns:
            float: The current price per coin.
        """
        url = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"
        req = urllib.request.Request(url, headers={"User-Agent": "Python Architectural Demo"})

        try:
            with urllib.request.urlopen(req, timeout=5) as response:
                json_data = response.read()
                price_data = json.loads(json_data)
                price = price_data["bitcoin"]["usd"]
                if type(price) not in (int, float) or not math.isfinite(price) or price <= 0:
                    raise ValueError("Missing positive Bitcoin price.")
                
                print("(PROD ADAPTER) Successfully fetched live price.")
                return price
        except (OSError, KeyError, TypeError, ValueError) as e:
            # Only the adapter chooses the demonstration fallback.
            print(f"[Price] Using the demonstration fallback (65,000 USD/BTC): {e}")
            return 65_000.0