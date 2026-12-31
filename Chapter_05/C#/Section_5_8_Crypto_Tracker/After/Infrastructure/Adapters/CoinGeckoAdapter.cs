using System.Collections.Generic;
using System.Net.Http;
using System.Text.Json;
using System.Threading.Tasks;
using Chapter05.CryptoTracker.After.Core.Ports;

namespace Chapter05.CryptoTracker.After.Infrastructure.Adapters
{
    /// <summary>
    /// ADAPTER 2: The Real Production Adapter.
    /// Encapsulates all the messy HTTP calls and 3rd-party JSON shapes here, 
    /// far away from our pure business logic.
    /// </summary>
    public class CoinGeckoAdapter : IPriceProviderPort
    {
        public async Task<decimal> GetBitcoinPrice()
        {
            using var client = new HttpClient { Timeout = TimeSpan.FromSeconds(5) };
            client.DefaultRequestHeaders.Add("User-Agent", "C# App");
            
            try
            {
                // Only the adapter has to change if CoinGecko changes its response shape.
                var json = await client.GetStringAsync("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
                var prices = JsonSerializer.Deserialize<Dictionary<string, Dictionary<string, decimal>>>(json);
                if (prices != null && prices.TryGetValue("bitcoin", out var bitcoin) && bitcoin != null &&
                    bitcoin.TryGetValue("usd", out var price) && price > 0)
                {
                    return price;
                }
            }
            catch (Exception error) when (error is HttpRequestException or TaskCanceledException or JsonException)
            {
                Console.WriteLine($"[Price] Live price unavailable: {error.Message}");
            }

            // This fixed value is only a demonstration fallback, never a live quote.
            Console.WriteLine("[Price] Using the demonstration fallback (65,000 USD/BTC).");
            return 65_000m;
        }
    }
}