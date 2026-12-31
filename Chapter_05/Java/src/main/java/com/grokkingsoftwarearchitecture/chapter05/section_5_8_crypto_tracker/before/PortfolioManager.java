package com.grokkingsoftwarearchitecture.chapter05.section_5_8_crypto_tracker.before;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.Duration;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.io.IOException;

/**
 * THE CORE (Tightly Coupled).
 * WARNING: This class is a "Liability" because it violates the 
 * Golden Rule of Separation of Concerns. 
 */
public class PortfolioManager {

    /**
     * Fetches the current Bitcoin price from the outside world and multiplies
     * it by the amount of BTC held.
     */
    public double calculateTotalValue(double btcAmount) {

        // FIX 1: Try-with-resources handles the "Close this HttpClient" warning.
        // VIOLATION: Hardcoded infrastructure dependency inside the logic.
        try (HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build()) {

            double currentPrice = fetchBitcoinPrice(client);

            return btcAmount * currentPrice;

        }
    }

    private double fetchBitcoinPrice(HttpClient client) {
        HttpRequest request = HttpRequest.newBuilder()
                .timeout(Duration.ofSeconds(5))
                .uri(URI.create("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"))
                .header("User-Agent", "Java App")
                .build();

        try {
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() == 200) {
                // Parse the nested field rather than depending on property order or whitespace.
                var usd = new ObjectMapper().readTree(response.body()).path("bitcoin").path("usd");
                double price = usd.asDouble();
                if (usd.isNumber() && Double.isFinite(price) && price > 0) return price;
            }
        } catch (IOException e) {
            System.out.println("[Price] Live price unavailable: " + e.getMessage());
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("Price request interrupted.", e);
        }
        // This fixed value is a demonstration fallback, not a live quote.
        System.out.println("[Price] Using the demonstration fallback (65,000 USD/BTC).");
        return 65_000;
    }
}
