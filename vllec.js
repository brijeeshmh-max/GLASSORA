
/* =========================================
   V-LLEC â€” GLASSORA AI ASSISTANT
   Frontend and API connection
========================================= */

(() => {
  "use strict";

  const API_URL = "https://glassora-backend.onrender.com/api/chat";

  const launcher = document.getElementById("vllecLauncher");
  const panel = document.getElementById("vllecPanel");
  const closeButton = document.getElementById("vllecClose");
  const messagesContainer = document.getElementById("vllecMessages");
  const input = document.getElementById("vllecInput");
  const sendButton = document.getElementById("vllecSend");

  if (!launcher || !panel || !closeButton ||
      !messagesContainer || !input || !sendButton) {
    return;
  }

  let conversation = [];
  let isLoading = false;

  const suggestions = document.querySelectorAll(".vllec-suggestion");
  const suggestionsContainer = document.getElementById("vllecSuggestions");

  /* ---------- OPEN AND CLOSE ---------- */

  function openChat() {
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    launcher.setAttribute("aria-expanded", "true");

    input.focus();
  }

  function closeChat() {
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    launcher.setAttribute("aria-expanded", "false");

    launcher.focus();
  }

  launcher.addEventListener("click", () => {
    if (panel.classList.contains("is-open")) {
      closeChat();
    } else {
      openChat();
    }
  });

  closeButton.addEventListener("click", closeChat);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" &&
        panel.classList.contains("is-open")) {
      closeChat();
    }
  });

  /* ---------- MESSAGE DISPLAY ---------- */

  function addMessage(text, sender) {
    const message = document.createElement("div");
    message.className = `vllec-message ${sender}`;

    const label = document.createElement("span");
    label.className = "vllec-message-label";
    label.textContent = sender === "user" ? "YOU" : "V-LLEC";

    const content = document.createElement("div");
    content.textContent = text;

    message.appendChild(label);
    message.appendChild(content);

    messagesContainer.appendChild(message);
    scrollToBottom();
  }

  function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  /* ---------- TYPING INDICATOR ---------- */

  function showTyping() {
    const typing = document.createElement("div");
    typing.className = "vllec-typing";
    typing.id = "vllecTyping";

    for (let i = 0; i < 3; i++) {
      typing.appendChild(document.createElement("span"));
    }

    messagesContainer.appendChild(typing);
    scrollToBottom();
  }

  function hideTyping() {
    const typing = document.getElementById("vllecTyping");
    if (typing) typing.remove();
  }

  /* ---------- INPUT STATE ---------- */

  function setLoading(loading) {
    isLoading = loading;
    input.disabled = loading;
    sendButton.disabled = loading;
    sendButton.textContent = loading ? "â€¦" : "âž¤";
  }

  /* ---------- SEND MESSAGE ---------- */

  async function sendMessage() {
    const userMessage = input.value.trim();

    if (!userMessage || isLoading) return;

    if (suggestionsContainer) {
      suggestionsContainer.remove();
    }

    addMessage(userMessage, "user");

    conversation.push({
      role: "user",
      content: userMessage
    });

    conversation = conversation.slice(-12);

    input.value = "";
    input.style.height = "auto";

    setLoading(true);
    showTyping();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: conversation
        })
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const data = await response.json();

      if (!data.reply || typeof data.reply !== "string") {
        throw new Error("Invalid assistant response.");
      }

      conversation.push({
        role: "model",
        content: data.reply
      });

      conversation = conversation.slice(-12);

      hideTyping();
      addMessage(data.reply, "assistant");

    } catch (error) {
      console.error("V-LLEC API error:", error);

      hideTyping();

      addMessage(
        "I'm having trouble connecting right now. Please try again in a moment, or use the project enquiry form to contact GLASSORA.",
        "assistant"
      );

    } finally {
      setLoading(false);

      // Only focus the input if the chatbot is still open.
      if (panel.classList.contains("is-open")) {
        input.focus();
      }
    }
  }

  /* ---------- SUGGESTIONS ---------- */

  suggestions.forEach((button) => {
    button.addEventListener("click", () => {
      if (isLoading) return;

      input.value = button.textContent.replace("â†—", "").trim();
      sendMessage();
    });
  });

  /* ---------- SEND BUTTON ---------- */

  sendButton.addEventListener("click", sendMessage);

  /* ---------- KEYBOARD SUPPORT ---------- */

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  });

  /* ---------- AUTO-RESIZE INPUT ---------- */

  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, 100)}px`;
  });

})();

