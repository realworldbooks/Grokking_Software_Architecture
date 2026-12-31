# infrastructure/in_memory_broker.py

import asyncio
from ..core.event_publisher import EventPublisher
from ..shared.event import Event
from ..shared.order_placed import OrderPlaced
from ..handlers.shipping_label_printer import ShippingLabelPrinter

class InMemoryBroker(EventPublisher):
    """
    THE SHOCK ABSORBER: Simulates a real message broker using an asyncio.Queue.
    
    The queue safely holds messages in memory until a background consumer is 
    ready to pull them, protecting the system from sudden spikes in traffic.
    """
    def __init__(self):
        # asyncio.Queue is an async-native way to pass data
        # between different tasks in the Python event loop.
        self.queue: asyncio.Queue[Event | None] = asyncio.Queue()
        self.shipping_service = ShippingLabelPrinter()

    async def publish_async(self, event: Event) -> None:
        """
        Accepts a message and immediately returns control to the caller.
        """
        await self.queue.put(event)

    async def start_listening_async(self) -> None:
        """
        Simulates independent background workers pulling messages off the queue.
        This runs continuously in an infinite loop, completely separated from 
        the user-facing web API.
        """
        while True:
            event = await self.queue.get()
            try:
                if event is None:
                    break
                if isinstance(event, OrderPlaced):
                    await self.shipping_service.handle_async(event)
            finally:
                self.queue.task_done()
        print("[Broker] Listener shutdown signal received. Memory safely reclaimed.")

    async def complete_publishing(self) -> None:
        """Queue the stop signal after all previously published events."""
        await self.queue.put(None)
