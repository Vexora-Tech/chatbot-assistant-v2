import ChatbotIcon from "./components/ChatbotIcon";
import Chatform from "./components/Chatform";
import ChatMessage from "./components/ChatMessage";
import { useState, useEffect, useRef } from "react";
import { URL, API_KEY } from "./components/Constants";

function App() {
  const [chatHistory, setChatHistory] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const chatBodyRef = useRef();

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const generateBotResponse = async (history) => {
    const updateHistory = (text) => {
      setChatHistory((prev) => [
        ...prev.filter((msg) => msg.text !== "Thinking..."),
        { role: "model", text },
      ]);
    };

    history = history.map((msg) => ({
      role: msg.role,
      content: msg.content || msg.text,
    }));

    const requestOption = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemma-3-4b-it:free",
        messages: history,
      }),
    };

    try {
      const response = await fetch(URL, requestOption);
      const data = await response.json();

      if (!response.ok) {
        console.log("Error response:", data);
        throw new Error(data.error?.message || "Something went wrong!");
      }

      const apiResponse = data.choices[0].message.content.trim();
      updateHistory(apiResponse);
    } catch (error) {
      console.log(error);
      updateHistory("Sorry, something went wrong!");
    }
  };

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className="container">
        {/* Toggle Button */}
        <button
          className={`chatbot-toggle ${isOpen ? "active" : ""}`}
          onClick={toggleChatbot}
          aria-label="Toggle chatbot"
        >
          {isOpen ? (
            <i className="fa-solid fa-xmark"></i>
          ) : (
            <i className="fa-solid fa-comment-dots"></i>
          )}
        </button>

        {/* Chat Popup */}
        <div className={`chat-popup ${isOpen ? "open" : ""}`}>
          <div className="chat-header">
            <div className="chat-info">
              <ChatbotIcon />
              <h1 className="font-medium">Chatbot</h1>
            </div>
            <button
              className="fa-solid fa-angle-down text-white"
              onClick={toggleChatbot}
              aria-label="Close chatbot"
            ></button>
          </div>
          <div className="chat-body" ref={chatBodyRef}>
            <div className="bot-message">
              <ChatbotIcon />
              <p className="message-text">
                Hi there👋 <br /> How can I help you?
              </p>
            </div>
            {chatHistory.map((chat, index) => (
              <ChatMessage key={index} chat={chat} />
            ))}
          </div>
          <div className="chat-footer">
            <Chatform
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
              generateBotResponse={generateBotResponse}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
