// classifier.js
// Rule-based prompt classifier for the demo widget
// This mirrors the actual routing logic the real system will use

const RULES = [
  {
    type: "Code Generation",
    model: "Claude Haiku / Llama 3 70B",
    tier: "Balanced",
    saving: "~60% vs Sonnet",
    keywords: ["write", "code", "function", "implement", "script", "program", "algorithm", "debug", "fix the", "build a", "create a function", "python", "javascript", "html", "css", "sql", "api"],
    reason: "Code keywords detected — routes to a code-capable, mid-tier model"
  },
  {
    type: "Complex Reasoning",
    model: "Claude Sonnet / Llama 3 70B",
    tier: "Powerful",
    saving: "None (needs full power)",
    keywords: ["analyze", "compare", "explain why", "trade-off", "evaluate", "discuss", "pros and cons", "difference between", "architecture", "strategy", "critique", "argue", "philosophical", "ethical"],
    reason: "Complex reasoning signals detected — needs the most capable model"
  },
  {
    type: "Summarization",
    model: "Claude Haiku",
    tier: "Balanced",
    saving: "~55% vs Sonnet",
    keywords: ["summarize", "summary", "tldr", "brief", "shorten", "condense", "overview", "key points", "main idea"],
    reason: "Summarization task — efficient model handles long context well"
  },
  {
    type: "Creative Writing",
    model: "Mistral / Claude Haiku",
    tier: "Balanced",
    saving: "~50% vs Sonnet",
    keywords: ["write a story", "poem", "creative", "fiction", "imagine", "write about", "essay about", "short story", "narrative"],
    reason: "Creative task — balanced model handles this with good quality"
  },
  {
    type: "Simple Q&A",
    model: "Titan Express / Llama 3 8B",
    tier: "Fast",
    saving: "~85% vs Sonnet",
    keywords: ["what is", "what are", "who is", "who was", "when did", "when was", "where is", "where was", "how many", "capital of", "define", "meaning of", "tell me about"],
    reason: "Simple factual query — fast, cheap model is more than sufficient"
  }
];

function classifyPrompt(prompt) {
  const lower = prompt.toLowerCase().trim();

  if (!lower) return null;

  // Check each rule
  for (const rule of RULES) {
    for (const keyword of rule.keywords) {
      if (lower.includes(keyword)) {
        return rule;
      }
    }
  }

  // Default: if prompt is short, treat as simple Q&A
  // If long, treat as complex reasoning
  const wordCount = lower.split(/\s+/).length;
  if (wordCount <= 10) {
    return RULES[4]; // Simple Q&A
  } else {
    return RULES[1]; // Complex reasoning
  }
}

// Exposed globally so index.html button can call it
function classifyDemo() {
  const input = document.getElementById("demoInput");
  const result = document.getElementById("demoResult");
  const prompt = input.value.trim();

  if (!prompt) {
    input.focus();
    return;
  }

  const classification = classifyPrompt(prompt);

  if (!classification) return;

  document.getElementById("resType").textContent = classification.type;
  document.getElementById("resModel").textContent = classification.model;
  document.getElementById("resReason").textContent = classification.reason;
  document.getElementById("resSaving").textContent = classification.saving;

  result.classList.remove("hidden");
}
