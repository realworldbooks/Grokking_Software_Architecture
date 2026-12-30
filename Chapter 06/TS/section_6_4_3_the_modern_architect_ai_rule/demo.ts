import type { Server } from "node:http";
import path from "node:path";
import express from "express";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

import ProductRepository from "./repositories/productRespositoryImpl.js";
import ShippingService from "./services/shippingCalculatorServiceImpl.js";
import PricingService from "./services/orderPricingService.js";
import OrderController from "./controllers/orderPricingController.js";

/**
 * The Execution Layer.
 * Replaces Program.cs to maintain consistency with the rest of the book's architecture.
 * Configures Swagger to act as the bridge between our code and the AI Agent.
 */
const run = () => {
  return new Promise<Server>((resolve) => {
    console.log("--- STARTING THE MODERN AI ARCHITECT DEMO (NODE.JS) ---");
    console.log("Goal: Turn our TypeScript codebase into a perfect LLM Prompt.");
    console.log("Swagger UI will be available at: http://localhost:3000/api-docs");
    console.log("\n--> Open the URL above and read the descriptions.");
    console.log("--> Notice how we are commanding the AI exactly how to behave!\n");

    const app = express();
    app.use(express.json());

    // Dependency Injection / Singleton setup
    const repo = new ProductRepository();
    const shipping = new ShippingService();
    const pricing = new PricingService(shipping, repo);

    const options = {
      definition: {
        openapi: "3.0.0",
        info: {
          title: "Chapter 06 AI-Ready API",
          version: "1.0.0",
          description: "The API bridge between business logic and LLM Agents.",
        },
        servers: [
          {
            url: "http://localhost:3000",
            description: "Local Development Server",
          },
        ],
      },
      // Path to the controller containing JSDoc/OpenAPI annotations
      // Note: Adjusted to ../../ to reach the root-level controllers directory if nested
      apis: [
        path
          .join(import.meta.dirname, "controllers", "*.js")
          .split(path.sep)
          .join("/"),
      ],
    };

    const specs = swaggerJsdoc(options);
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

    // Mount the Controller
    app.use("/", OrderController(pricing));

    const server = app.listen(3000, () => {
      resolve(server);
    });
  });
};

export const Demo = { run };
