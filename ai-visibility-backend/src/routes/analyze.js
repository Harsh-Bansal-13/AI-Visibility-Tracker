const express = require("express");
const pLimit = require("p-limit").default;
const { generateHybridPrompts } = require("../services/promptsService");
const { getAIResponse } = require("../services/aiService");
const { analyzeResponses } = require("../services/analysisService");
const { withTimeout } = require("../utils/withTimeout");

const router = express.Router();
const limit = pLimit(3); // concurrency limit

router.post("/", async (req, res) => {
  try {
    const { category, brands } = req.body;

    if (!category || typeof category !== "string" || !category.trim()) {
      return res.status(400).json({
        error: "category must be a non-empty string"
      });
    }

    if (
      !Array.isArray(brands) ||
      brands.length === 0 ||
      !brands.every(
        (b) => typeof b === "string" && b.trim().length > 0
      )
    ) {
      return res.status(400).json({
        error: "brands must be a non-empty array of valid strings"
      });
    }

    const normalizedBrands = [...new Set(brands.map(b => b.trim()))];

    const prompts = await generateHybridPrompts(category.trim());

    const aiResults = await Promise.all(
      prompts.map(prompt =>
        limit(async () => {
          const response = await withTimeout(
            getAIResponse(prompt),
            10000
          );
          return { prompt, response };
        })
      )
    );

    const result = analyzeResponses(aiResults, normalizedBrands);
    res.json(result);

  } catch (err) {
    console.error("Analyze error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
