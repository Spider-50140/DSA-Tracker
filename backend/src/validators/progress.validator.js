const { z } = require("zod");

const updateProgressSchema = z.object({
  body: z.object({
    status: z.enum(["completed", "revisit_later", "pending"], {
      errorMap: () => ({ message: "Status must be completed, revisit_later, or pending" })
    }),
  }),
});

module.exports = { updateProgressSchema };
