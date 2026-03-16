require("dotenv").config();

const nodeEnv = process.env.NODE_ENV || "development";
const isProduction = nodeEnv === "production";

const defaults = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/dsa-tracker",
  jwtSecret: process.env.JWT_SECRET || "default_secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
};

const missingProdVars = ["MONGO_URI", "JWT_SECRET", "CLIENT_URL"].filter(
  (key) => !process.env[key]
);

if (isProduction && missingProdVars.length > 0) {
  throw new Error(
    `Missing required production environment variables: ${missingProdVars.join(", ")}`
  );
}

module.exports = {
  port: defaults.port,
  nodeEnv,
  mongoUri: defaults.mongoUri,
  jwtSecret: defaults.jwtSecret,
  jwtExpiresIn: defaults.jwtExpiresIn,
  clientUrl: defaults.clientUrl,
};
