const express = require("express");
const { generateHybridPrompts } =require("../services/promptsService")
const { getAIResponse } = require("../services/aiService");
const { analyzeResponses } = require("../services/analysisService");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { category, brands } = req.body;

    if (!category || !brands || brands.length === 0) {
      return res.status(400).json({ error: "Category and brands are required" });
    }


    const prompts = await generateHybridPrompts(category);


    const aiResults = [];
    for (const prompt of prompts) {
      const response = await getAIResponse(prompt);
      aiResults.push({ prompt, response });
    }

    const result = analyzeResponses(aiResults, brands);

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
