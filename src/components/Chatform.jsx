import React, { useRef } from "react";

export default function Chatform({
  chatHistory,
  setChatHistory,
  generateBotResponse,
}) {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;
    inputRef.current.value = "";

    const newUserMessage = { role: "user", text: userMessage };

    //Update the chatHistory with User's history
    setChatHistory((history) => [...history, newUserMessage]);

    //add a thinking placeholder for bot
    setTimeout(() => {
      setChatHistory((history) => [
        ...history,
        { role: "model", text: "Thinking..." },
      ]);
      // call the function to generate the bot's response
      generateBotResponse([
        ...chatHistory,
        { role: "user", content: userMessage },
      ]);
    }, 100);
  };

  return (
    <>
      <form action="#" className="chat-form" onSubmit={handleFormSubmit}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Message..."
          required
          className="message-input"
        />
        <button type="submit" className="fa-solid fa-arrow-up"></button>
      </form>
    </>
  );
}
