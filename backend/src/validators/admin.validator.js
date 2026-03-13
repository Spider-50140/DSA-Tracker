const { z } = require("zod");

const createTopicSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required").trim(),
    slug: z.string().min(1).trim(),
    order: z.number().int(),
    description: z.string().optional(),
    isPublished: z.boolean().optional()
  })
});

const updateTopicSchema = z.object({
  body: z.object({
    name: z.string().min(1).trim().optional(),
    slug: z.string().min(1).trim().optional(),
    order: z.number().int().optional(),
    description: z.string().optional(),
    isPublished: z.boolean().optional()
  })
});

const createProblemSchema = z.object({
  body: z.object({
    topicId: z.string().min(1),
    title: z.string().min(1).trim(),
    slug: z.string().min(1).trim(),
    difficulty: z.enum(["easy", "medium", "hard"]),
    order: z.number().int(),
    description: z.string().optional(),
    links: z.object({
      leetcode: z.string().optional(),
      youtube: z.string().optional(),
      article: z.string().optional()
    }).optional()
  })
});

const updateProblemSchema = z.object({
  body: z.object({
    title: z.string().min(1).trim().optional(),
    difficulty: z.enum(["easy", "medium", "hard"]).optional(),
    order: z.number().int().optional(),
    links: z.object({
      leetcode: z.string().optional(),
      youtube: z.string().optional(),
      article: z.string().optional()
    }).optional()
  })
});

const jsonImportSchema = z.object({
  body: z.object({
    topic: z.string().min(1),
    problems: z.array(z.object({
      title: z.string().min(1),
      difficulty: z.enum(["easy", "medium", "hard"]),
      leetcode: z.string().optional(),
      youtube: z.string().optional(),
      article: z.string().optional()
    }))
  })
});

const reorderProblemsSchema = z.object({
  body: z.object({
    topicId: z.string().min(1),
    orderedIds: z.array(z.string().min(1)).min(1)
  })
});

module.exports = {
  createTopicSchema,
  updateTopicSchema,
  createProblemSchema,
  updateProblemSchema,
  jsonImportSchema,
  reorderProblemsSchema
};
