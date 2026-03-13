const app = require("./app");
const connectDB = require("./config/db");
const envVars = require("./config/env");

// Connect to Database
connectDB();

const server = app.listen(envVars.port, () => {
  console.log(`Server is running in ${envVars.nodeEnv} mode on port ${envVars.port}`);
  console.log(`API Docs available at http://localhost:${envVars.port}/api-docs`);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error(`Unhandled Rejection: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
