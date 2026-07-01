import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

const ChatBot = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const chatEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      text: input,
      sender: "user",
    };

    try {
      const res = await axios.post("http://localhost:8080/api/chat", {
        prompt: input,
      });

      const botMessage = {
        text: res.data,
        sender: "bot",
      };

      setMessages((prev) => [...prev, userMessage, botMessage]);
    } catch (error) {
      console.error("Error fetching response", error);

      setMessages((prev) => [
        ...prev,
        userMessage,
        {
          text: "Error retrieving response",
          sender: "bot",
        },
      ]);
    }

    setInput("");
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="container mt-5">
      <div className="card shadow-lg">

        <div className="card-header bg-primary text-white text-center">
          <h4>ChatGPT Chatbot</h4>
        </div>

        <div
          className="card-body chat-box"
          style={{ height: "400px", overflowY: "auto" }}
        >
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`d-flex ${
                msg.sender === "user"
                  ? "justify-content-end"
                  : "justify-content-start"
              } mb-3`}
            >
              <div
                className={`p-3 rounded shadow ${
                  msg.sender === "user"
                    ? "bg-primary text-white"
                    : "bg-light text-dark"
                }`}
                style={{ maxWidth: "70%" }}
              >
                {msg.text}
              </div>
            </div>
          ))}

          <div ref={chatEndRef}></div>
        </div>

        <div className="card-footer">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && sendMessage()
              }
            />

            <button
              className="btn btn-primary"
              onClick={sendMessage}
            >
              Send
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ChatBot;