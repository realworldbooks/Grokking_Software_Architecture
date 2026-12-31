import crypto from 'crypto';
import { InMemoryBroker } from './infrastructure/inMemoryBroker.js';
import { OrderController } from './controllers/orderController.js';
import { lastValueFrom } from 'rxjs';

/**
 * THE COMPOSITION ROOT: Where the application wires all the decoupled reactive pieces 
 * together and executes the simulation.
 */
export class Demo {
    static async run() {
        console.log("=== Section 7.4: Event Definition & Temporal Decoupling ===\n");

        // 1. Wire up the Shared Infrastructure (The Broker)
        const broker = new InMemoryBroker();

        // 2. Spin up the Consumer in the background
        // We initialize the listener so it operates independently on the event loop.
        const listener = broker.startListening();

        // 3. Instantiate the API Service (The Producer)
        const orderController = new OrderController(broker);
        
        // 4. Publish the checkout event and then drain the broker.
        try {
          await lastValueFrom(orderController.checkout(crypto.randomUUID(), 149.99));
        } finally {
          broker.completePublishing();
          await listener;
        }

        console.log("=== Simulation Complete & Cleaned Up ===");
    }
}
