import ChatbotIcon from "./components/ChatbotIcon";
import Chatform from "./components/Chatform";
import ChatMessage from "./components/ChatMessage";
import { useState } from "react";

function App() {
  const [chatHistory, setChatHistory] = useState([]);

  return (
    <>
      <div className="container">
        <div className="chat-popup">
          {/* Chatbot Header */}
          <div className="chat-header">
            <div className="chat-info">
              <ChatbotIcon />
              <h1 className="font-medium">Chatbot</h1>
            </div>
            <button className="fa-solid fa-angle-down text-white "></button>
          </div>
          {/* Chatbot Body */}
          <div className="chat-body ">
            <div className="bot-message ">
              <ChatbotIcon />
              <p className="message-text">
                Hi there👋 <br /> How can i help you?
              </p>
            </div>
            {/* Render the chathistory dynamically */}
            {chatHistory.map((chat, index) => (
              <ChatMessage key={index} chat={chat} />
            ))}
          </div>
          {/* Chatbot Footer */}
          <div className="chat-footer">
            <Chatform setChatHistory={setChatHistory} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
