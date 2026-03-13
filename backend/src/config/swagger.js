const swaggerJsDoc = require("swagger-jsdoc");
const envVars = require("./env");

const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "DSA Prep Tracker API",
      version: "1.0.0",
      description: "API for DSA Prep Tracker application",
    },
    servers: [
      {
        url: `http://localhost:${envVars.port}`,
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["./src/routes/*.js", "./src/docs/*.js"],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);

module.exports = swaggerDocs;
