# Intelligent Prompt Router

A submission website for **Hack'A'War** — presenting our idea for an intelligent LLM routing system.

> **Note:** This repo contains the *display website* only — not the actual project. The working system will be built during the hackathon.

---

## What the idea is

Most teams using multiple LLMs just pick one model and send everything to it. Usually the most capable (and most expensive) one, just to be safe.

The problem is that 40–60% of those prompts are simple — factual lookups, short Q&As, basic rewrites — and they absolutely don't need a frontier model to handle them. You're paying Sonnet prices for questions a Llama 8B could answer in a fraction of the time and cost.

Our solution is a **classifier that sits in front of your LLM calls** and decides which model each prompt actually deserves. Fast and cheap for simple stuff. Powerful for complex reasoning. The right model for code generation. No manual triage. No wasted spend.

---

## What's in this repo

```
prompt-router/
├── index.html        ← Main landing page
├── detail.html       ← Technical deep dive (page 2)
├── css/
│   └── style.css     ← All styles, organized by component
├── js/
│   classifier.js     ← Rule-based routing logic (try it live on the site)
│   main.js           ← Scroll animations and UI interactions
└── README.md         ← You're reading it
```

---

## How to run it locally

No build tools, no npm install, nothing to configure. Just open the files.

```bash
git clone https://github.com/YOUR_USERNAME/prompt-router.git
cd prompt-router
# Open index.html in your browser
```

Or if you prefer a local server:

```bash
# Python 3
python -m http.server 8000
# Then open http://localhost:8000
```

---

## How to host it (free)

**GitHub Pages** is the easiest option:

1. Push this repo to GitHub
2. Go to Settings → Pages
3. Set source to `main` branch, `/ (root)` folder
4. Your site will be live at `https://YOUR_USERNAME.github.io/prompt-router`

Takes about 2 minutes.

---

## The interactive demo on the site

The landing page has a live classifier widget. Type any prompt and it'll show you which model tier it would route to, and why. It's rule-based (keyword matching + length heuristics) — the same logic we'll implement as the core of the actual system on hackathon day.

Try these to see different routing decisions:
- `"What is the capital of France?"` → Fast tier
- `"Write a sorting algorithm in Python"` → Balanced / Code tier  
- `"Compare microservices vs monolith architecture with trade-offs"` → Powerful tier

---

## What we'll actually build on hackathon day

The real project will be:

- A **FastAPI backend** that receives prompts, runs the classifier, calls **Amazon Bedrock**, and returns responses
- A **dashboard** showing live routing decisions and a running cost-savings counter
- The classifier enhanced with a small ML model (scikit-learn) trained on prompt-complexity pairs
- Demo showing measurable cost savings vs always routing to the most expensive model

---

## AWS services we plan to use

- **Amazon Bedrock** — unified API for Claude, Titan, Llama, Mistral
- **AWS Lambda** (optional) — serverless deployment of the router
- Models in use: Claude Haiku, Claude Sonnet, Amazon Titan, Llama 3 8B, Llama 3 70B, Mistral

---

## Team

Built for Hack'A'War · Intelligent Systems Track
