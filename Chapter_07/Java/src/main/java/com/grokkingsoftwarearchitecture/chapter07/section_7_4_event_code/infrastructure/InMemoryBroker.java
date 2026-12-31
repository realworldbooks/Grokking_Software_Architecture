package com.grokkingsoftwarearchitecture.chapter07.section_7_4_event_code.infrastructure;

import com.grokkingsoftwarearchitecture.chapter07.section_7_4_event_code.core.EventPublisher;
import com.grokkingsoftwarearchitecture.chapter07.section_7_4_event_code.shared.Event;
import com.grokkingsoftwarearchitecture.chapter07.section_7_4_event_code.shared.OrderPlaced;
import com.grokkingsoftwarearchitecture.chapter07.section_7_4_event_code.handlers.ShippingLabelPrinter;

import java.util.Optional;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.CompletableFuture;

/**
 * THE SHOCK ABSORBER: Simulates a real message broker (like RabbitMQ or Azure Service Bus).
 * This infrastructure layer completely decouples the Producer from the Consumer.
 */
public class InMemoryBroker implements EventPublisher {
    
    // We use Java's BlockingQueue to act as an in-memory queue. 
    // It safely holds messages in memory until a background consumer asks for them.
    private final BlockingQueue<Optional<Event>> _channel = new LinkedBlockingQueue<>();
    private final ShippingLabelPrinter _shippingService = new ShippingLabelPrinter();

    /**
     * Accepts a message and immediately returns control to the caller.
     */
    @Override
    public <T extends Event> void publishAsync(T event) {
        _channel.add(Optional.of(event));
    }

    // A terminal queue entry lets the listener drain all previously published events.
    public void completePublishing() {
        _channel.add(Optional.empty());
    }

    /**
     * Simulates the background worker continuously pulling new messages as they arrive,
     * completely independent of the web request lifecycle.
     */
    public CompletableFuture<Void> startListeningAsync() {
        return CompletableFuture.runAsync(() -> {
            try {
                while (true) {
                    Optional<Event> event = _channel.take();
                    if (event.isEmpty()) return;
                    if (event.get() instanceof OrderPlaced orderPlaced) {
                        _shippingService.handleAsync(orderPlaced).join();
                    }
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
    }
}