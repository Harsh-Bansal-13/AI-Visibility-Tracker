require("dotenv").config();
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function getAIResponse(prompt) {
  try {
    const chatCompletion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content:
            "You are an expert software analyst. Answer clearly and concisely.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

    return chatCompletion.choices[0]?.message?.content || "";
  } catch (err) {
    console.error("Groq error:", err.message);
   return res.status(502).json({ error: "AI provider error" });
  }
}

module.exports = { getAIResponse };


// require("dotenv").config();
// const { GoogleGenerativeAI } = require("@google/generative-ai");

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// const model = genAI.getGenerativeModel({
//   model: "gemini-2.5-flash"
// });

// async function getAIResponse(prompt) {
//   const result = await model.generateContent(prompt);
//   return result.response.text();
// }

// module.exports = { getAIResponse };