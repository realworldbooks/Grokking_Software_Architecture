using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Text.Json;

namespace Chapter05.CryptoTracker.Before
{
    /// <summary>
    /// THE CORE (Tightly Coupled).
    /// WARNING: This class is a major architectural liability. 
    /// It mixes pure domain logic (calculating portfolio value) with 
    /// infrastructure concerns (making HTTP calls to external APIs).
    /// </summary>
    public class PortfolioManager
    {
        /// <summary>
        /// Calculates the total USD value of a Bitcoin balance.
        /// </summary>
        public decimal CalculateTotalValue(decimal btcAmount)
        {
            // VIOLATION 1: Hard-coded infrastructure dependency.
            // By 'new-ing' up an HttpClient here, we tie our business logic 
            // directly to the network interface.
            using var client = new HttpClient { Timeout = TimeSpan.FromSeconds(5) };
            client.DefaultRequestHeaders.Add("User-Agent", "C# App"); 

            try
            {
                // This before version still blocks on and parses an external response inside business logic.
                var json = client.GetStringAsync("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd").GetAwaiter().GetResult();
                var prices = JsonSerializer.Deserialize<Dictionary<string, Dictionary<string, decimal>>>(json);
                if (prices != null && prices.TryGetValue("bitcoin", out var bitcoin) && bitcoin != null &&
                    bitcoin.TryGetValue("usd", out var price) && price > 0)
                {
                    return btcAmount * price;
                }
            }
            catch (Exception error) when (error is HttpRequestException or TaskCanceledException or JsonException)
            {
                Console.WriteLine($"[Price] Live price unavailable: {error.Message}");
            }

            // This fixed value is only a demonstration fallback, never a live quote.
            Console.WriteLine("[Price] Using the demonstration fallback (65,000 USD/BTC).");
            return btcAmount * 65_000m;
        }
    }
}