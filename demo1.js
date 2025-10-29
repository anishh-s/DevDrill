// ai.js

import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyC6cXfzmwl-yY5CWUxzIQ0yM63mTVt83R4"; // ⚠️ Replace this safely in testing only

const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");

if (!API_KEY || API_KEY.length < 30) {
  displayMessage("system", "❌ API key missing or invalid.");
  userInput.disabled = true;
  sendButton.disabled = true;
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
const chat = model.startChat({ history: [], generationConfig: { maxOutputTokens: 500 } });

function displayMessage(sender, text, isLoading = false) {
  const msg = document.createElement("div");
  msg.classList.add("message");

  if (sender === "user") {
    msg.classList.add("user-message");
    msg.textContent = `You: ${text}`;
  } else if (sender === "ai") {
    msg.classList.add("ai-message");
    msg.innerHTML = `<strong>AI:</strong> ${formatAIText(text)}`;
  } else {
    msg.classList.add("system-message");
    msg.textContent = text;
  }

  if (isLoading) {
    msg.id = "loading-msg";
  }

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function formatAIText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/```([\s\S]*?)```/g, "<pre><code>$1</code></pre>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br>");
}

async function sendMessage() {
  const question = userInput.value.trim();
  if (!question) return;

  displayMessage("user", question);
  displayMessage("ai", "...", true);
  userInput.value = "";
  userInput.disabled = true;
  sendButton.disabled = true;

  try {
    const result = await chat.sendMessage(question);
    const response = await result.response;
    const answer = await response.text();

    document.getElementById("loading-msg")?.remove();
    displayMessage("ai", answer);
  } catch (error) {
    console.error(error);
    document.getElementById("loading-msg")?.remove();
    displayMessage("system", "Error talking to AI: " + error.message);
  }

  userInput.disabled = false;
  sendButton.disabled = false;
  userInput.focus();
}

sendButton.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendMessage();
  }
});

window.onload = () => {
  displayMessage("ai", "Hi! I'm CodeCracker AI 🤖. Ask me anything related to coding!");
};