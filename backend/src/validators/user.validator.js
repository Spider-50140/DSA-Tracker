const { z } = require("zod");

const updateProfileSchema = z.object({
  body: z.object({
    bio: z.string().max(300, "Bio cannot exceed 300 characters").optional(),
    targets: z.object({
      weekly: z.number().int().min(0).optional(),
      monthly: z.number().int().min(0).optional(),
    }).optional(),
  }),
});

module.exports = { updateProfileSchema };
