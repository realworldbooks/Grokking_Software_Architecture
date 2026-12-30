import type { Server } from "node:http";
import express from "express";
import swaggerUi from "swagger-ui-express";

import {
  SqlOrderRepository,
  SqlCustomerRepository,
  SqlItemRepository,
  SmtpEmailService,
} from "../infrastructure/repositories.js";

import OrderService from "../application/orderService.js";
import { OrderRequest, OrderItemRequest } from "../application/orderRequest.js";
import OrderController from "./controllers/orderController.js";
const app = express();
app.use(express.json());

// --- THE COMPOSITION ROOT ---
// ARCHITECTURE NOTE: Because the Presentation layer sits at the very
// top of the 4-layer stack, it is responsible for wiring all the
// layers together via Dependency Injection.
const orderRepo = new SqlOrderRepository();
const customerRepo = new SqlCustomerRepository();
const itemRepo = new SqlItemRepository();
const emailService = new SmtpEmailService();
const orderService = new OrderService(orderRepo, customerRepo, itemRepo, emailService);

// Instantiate your dedicated Controller class!
const orderController = new OrderController(orderService);

/**
 * THE EXPRESS ROUTE (The Web Framework Boundary)
 * ARCHITECTURE NOTE: Express handles the HTTP parsing, but we immediately
 * delegate the actual control flow to our pure-architecture OrderController.
 */
interface IncomingOrder {
  customerId: unknown;
  items?: { itemId: unknown; quantity: unknown }[];
}
app.post<Record<string, never>, unknown, IncomingOrder>("/order", (req, res) => {
  try {
    // 1. DEFENSIVE FILTERING (The Presentation Boundary)
    // Explicitly cast to Number to break the "string-based XSS" taint.
    const sanitizedCustomerId = Number(req.body.customerId);

    const sanitizedItems = (req.body.items || []).map((item) => {
      // Mapping to a new object ensures we aren't passing raw req.body refs.
      return new OrderItemRequest(Number(item.itemId), Number(item.quantity));
    });

    // 2. Instantiate the DTO with cleaned data.
    const requestDto = new OrderRequest(sanitizedCustomerId, sanitizedItems);

    // 3. The Controller remains 'Thin'.
    const jsonResponse = orderController.createOrder(requestDto);

    // 4. Return as JSON (The Secure Sink).
    res.status(200).json(jsonResponse);
  } catch (error) {
    // DO NOT reflect error.message if it contains user input.
    res.status(400).json({ error: "Invalid order request structure." });
  }
});
// --- SWAGGER UI CONFIGURATION ---
// This provides an interactive UI identical to the C# and Java versions.
const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Rich Domain / Thin Controller Traditional 4-Layer Architecture API",
    version: "1.0.0",
  },
  paths: {
    "/order": {
      post: {
        summary: "Create an order using the Item ID Lookup pattern",
        requestBody: {
          content: {
            "application/json": {
              example: {
                customerId: 123,
                items: [
                  { itemId: 1, quantity: 1 },
                  { itemId: 2, quantity: 2 },
                ],
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Success",
            content: {
              "application/json": {
                example: { OrderId: 1234, TotalPrice: 180.0, CustomerEmail: "gold@example.com" },
              },
            },
          },
        },
      },
    },
  },
};
app.use("/swagger", swaggerUi.serveFiles(swaggerDocument), swaggerUi.setup(swaggerDocument));

// Add a friendly redirect from the root so you don't get a "Cannot GET /" error
app.get("/", (req, res) => {
  res.redirect("/swagger/");
});

// --- STARTUP ---
const PORT = 5000;

// Wrap the execution in a run() method
const run = () => {
  return new Promise<Server>((resolve) => {
    const server = app.listen(PORT, () => {
      console.log(
        "--- RICH DOMAIN / THIN CONTROLLER TRADITIONAL 4-LAYER ARCHITECTURE APP RUNNING (NODE.JS) ---"
      );
      console.log(`Swagger UI available at: http://localhost:${PORT}/`);
      console.log("---------------------------------------------");

      // Return the server instance back to the menu
      resolve(server);
    });
  });
};

// Export the run method so menu.ts can find it
export const Demo = { run };
