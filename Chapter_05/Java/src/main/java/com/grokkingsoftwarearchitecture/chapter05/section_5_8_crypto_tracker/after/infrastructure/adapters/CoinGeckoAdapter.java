package com.grokkingsoftwarearchitecture.chapter05.section_5_8_crypto_tracker.after.infrastructure.adapters;

import com.grokkingsoftwarearchitecture.chapter05.section_5_8_crypto_tracker.after.core.ports.PriceProviderPort;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.Duration;
import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

/**
 * INFRASTRUCTURE LAYER (Adapter)
 * * ARCHITECTURE NOTE:
 * This class translates the external CoinGecko API into the 
 * PriceProviderPort interface required by our core domain.
 */
public class CoinGeckoAdapter implements PriceProviderPort {

    /**
     * A single client is built once and reused for every request. It owns a
     * connection pool and a selector thread, so creating one per call would leak
     * resources. Because HttpClient is AutoCloseable from Java 21 onward, a
     * long-running process can close it during shutdown.
     */
    private static final HttpClient HTTP_CLIENT = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();

    @Override
    public double getBitcoinPrice() {
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .timeout(Duration.ofSeconds(5))
                    .uri(URI.create("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"))
                    .header("accept", "application/json")
                    .build();

            HttpResponse<String> response = HTTP_CLIENT.send(request, HttpResponse.BodyHandlers.ofString());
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
