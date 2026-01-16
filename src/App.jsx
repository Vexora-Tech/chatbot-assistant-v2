import ChatbotIcon1 from "./components/ChatbotIcon1";
import ChatbotIcon from "./components/ChatbotIcon";

function App() {
  return (
    <>
      <div className="container">
        <div className="chat-popup">
          {/* Chatbot Header */}
          <div className="chat-header">
            <div className="chat-info">
              <ChatbotIcon1 />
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
            <div className="user-message">
              <p className="message-text">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Sapiente voluptatem porro asperiores itaque illo nulla pariatur
                eligendi corrupti exercitationem sed.
              </p>
            </div>
          </div>
          {/* Chatbot Footer */}
          <div className="chat-footer">
            <form action="#" className="chat-form">
              <input
                type="text"
                placeholder="Message..."
                required
                className="message-input"
              />
              <button className="fa-solid fa-arrow-up"></button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
