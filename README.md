# 🧠 AI Visibility Tracker

> Track how visible your brand is in AI-generated search answers.

When users ask AI tools questions like **“What’s the best CRM for startups?”**, some brands consistently appear while others don’t.

**AI Visibility Tracker** helps brands understand:
- Whether they are mentioned by AI
- How often they appear compared to competitors
- Whether they are mentioned first (authority signal)
- Which prompts and contexts drive visibility

---

## 🚀 What This Project Does

This tool simulates **AI Search Visibility tracking** by:
1. Taking a **category** (e.g. *CRM software*)
2. Taking a list of **brands to track**
3. Running multiple **AI-style prompts**
4. Analyzing AI responses to compute visibility metrics
5. Displaying results in a **clean dashboard**

---

## ✨ Key Features (V1)

- Category-based AI visibility analysis  
- Track multiple competing brands  
- AI-powered responses using Groq (LLaMA 3.1)  
- Brand mention detection & ranking  
- Metrics dashboard with charts  
- Prompt-level breakdown of AI answers  

---

## 📊 Key Metrics Explained

### 🔹 AI Visibility
How often a brand appears across all prompts.

```
AI Visibility = (Prompts where brand appears / Total prompts) × 100
```

### 🔹 Citation Share
How much of the total AI mentions a brand owns.

```
Citation Share = (Brand mentions / Total mentions) × 100
```

### 🔹 First Mention Rate
When a brand appears, how often is it mentioned first?

```
First Mention Rate = (First mentions / Prompts where brand appears) × 100
```

This reflects **brand authority and dominance** in AI answers.

---

## 🏗 Tech Stack

### Frontend
- Next.js (App Router)
- React
- Tailwind CSS
- Charts (Chart.js / Recharts)

### Backend
- Node.js
- Express.js

### AI Provider
- Groq API  
- Model: `llama-3.1-8b-instant`

> AI provider is abstracted and can be swapped easily.

---

## 🔄 How It Works

1. User inputs category & brands  
2. System generates realistic prompts  
3. Prompts are sent to the AI model  
4. Responses are analyzed for:
   - Mentions
   - Position
   - Frequency  
5. Aggregated metrics are shown in a dashboard  

---

## 📁 Project Structure

```
ai-visibility-tracker/
│
├── backend/
│   ├── src/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── analysis/
│   │   └── index.js
│
├── ai-visibility-ui/
│   ├── app/
│   ├── components/
│   └── styles/
│
└── README.md
```

---

## ▶️ Run Locally

### Backend
```bash
cd ai-visibility-backend
npm install
npm run dev
```

Runs on:
```
http://localhost:5000
```

### Frontend
```bash
cd ai-visibility-ui
npm install
npm run dev
```

Runs on:
```
http://localhost:3000
```

---

## 🧪 Example Input

```
Category: CRM software
Brands: Salesforce, HubSpot, Oracle
```

### Example Output
- HubSpot: Highest AI Visibility
- Salesforce: Strong citation share
- Oracle: Low visibility

---

## 🧠 Design Decisions

- Prompt-based AI analysis for realism
- Lightweight text-based entity detection
- Focus on insight clarity over over-engineering
- Metrics designed to mirror real AI search behavior

---

## 🚀 Future Improvements

- Multiple AI runs for statistical confidence
- NLP-based brand/entity detection
- Historical trend tracking
- Multi-AI provider comparison
- Database persistence
- Source / citation extraction

---

## 🎥 Demo & Recording

- Short demo video (2–3 minutes)
- Full screen recording of build process

---

## 🙌 Final Note

This project focuses on **product thinking, real-world constraints, and extensibility**, not just raw implementation.

The goal is to help brands **understand and improve their visibility in AI-driven search experiences**.
