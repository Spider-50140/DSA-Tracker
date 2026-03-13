const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const envVars = require("./config/env");
const swaggerDocs = require("./config/swagger");
const routes = require("./routes");
const { errorMiddleware } = require("./middlewares/error.middleware");
const { notFoundMiddleware } = require("./middlewares/notFound.middleware");

const app = express();

// Middleware
app.use(cors({ origin: envVars.clientUrl, credentials: true }));
app.use(express.json());

// Swagger Docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Routes
app.use("/api/v1", routes);

// Base route
app.get("/", (req, res) => {
  res.send("DSA Prep Tracker API is running...");
});

// Error Handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
