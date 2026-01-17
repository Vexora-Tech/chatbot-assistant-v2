import React, { useRef } from "react";

export default function Chatform({ setChatHistory }) {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;
    inputRef.current.value = "";

    //Update the chatHistory with User's history
    setChatHistory((history) => [
      ...history,
      { role: "user", text: userMessage },
    ]);

    //add a thinking placeholder for bot
    setTimeout(() => {
      setChatHistory((history) => [
        ...history,
        { role: "model", text: "Thinking..." },
      ]);
    }, 600);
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
        <button className="fa-solid fa-arrow-up"></button>
      </form>
    </>
  );
}
