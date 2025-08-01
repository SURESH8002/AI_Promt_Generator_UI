const templates = {
  image: "Create an ultra-realistic AI image of {{topic}}, in 4K resolution, trending on ArtStation.",
  blog: "Write a detailed blog post about '{{topic}}', including an introduction, benefits, challenges, and conclusion.",
  tweet: "Write a witty tweet about '{{topic}}' that would go viral, under 280 characters.",
  code: "Write clean, commented JavaScript code to implement {{topic}}, suitable for beginners.",
};

const input = document.getElementById("input");
const category = document.getElementById("category");
const output = document.getElementById("output");
const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");
const themeToggle = document.getElementById("toggle-theme");

// Generate prompt based on template
generateBtn.addEventListener("click", () => {
  const topic = input.value.trim();
  const selected = category.value;
  const template = templates[selected];

  if (!topic) {
    output.textContent = "⚠ Please enter a topic.";
    return;
  }

  const prompt = template.replace("{{topic}}", topic);
  output.textContent = prompt;
});

// Copy to clipboard
copyBtn.addEventListener("click", () => {
  const text = output.textContent;
  if (!text || text.includes("Please enter")) return;

  navigator.clipboard.writeText(text).then(() => {
    copyBtn.textContent = "✅ Copied!";
    setTimeout(() => {
      copyBtn.textContent = "📋 Copy Prompt";
    }, 1500);
  });
});

// Theme toggle (light/dark)
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  themeToggle.textContent = dark ? "☀" : "🌙";
});