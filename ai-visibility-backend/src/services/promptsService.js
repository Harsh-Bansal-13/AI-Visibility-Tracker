const { getAIResponse } = require("./aiService");

const CORE_PROMPTS = [
   "What are the best {{category}} available today?",
  "Which {{category}} are most commonly recommended and why?",
  "Which {{category}} are best suited for startups or small teams?",
  "What are some affordable or cost-effective {{category}} options?",
  "What are the most popular {{category}} used by businesses today?"
];


function buildPromptGeneratorPrompt(category) {
  return `
You are helping generate search-style questions that a user would ask an AI assistant.

Category: "${category}"

Generate exactly 5 realistic, neutral questions that a user might ask an AI when researching this category.

Rules:
- Questions must NOT include any brand names
- Questions should reflect different user intents (comparison, affordability, suitability, popularity, ease of use)
- Questions must be short and clear
- Do NOT add explanations
- Do NOT number the questions
- Output ONLY the questions, one per line
`.trim();
}


async function generateHybridPrompts(category) {
 
  const manualPrompts = CORE_PROMPTS.map(p =>
    p.replace("{{category}}", category)
  );


  const aiPrompt = buildPromptGeneratorPrompt(category);
  const aiResponse = await getAIResponse(aiPrompt);

  const aiPrompts = aiResponse
    .split("\n")
    .map(p => p.trim())
    .filter(Boolean);

  const finalPrompts = [...new Set([...manualPrompts, ...aiPrompts])];

  return finalPrompts.slice(0, 10); // V1 limit
}

module.exports = { generateHybridPrompts };
