import { useState } from "react";
import BotMessage from "./BotMessage.jsx";
import UserMessage from "./UserMessage.jsx";
import UserInput from "./UserInput.jsx";
export default function ChatBody() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! How can I assist you today?" },
  ]);

  return (
    <div className="chat-body">
      {messages.map((msg, index) =>
        msg.sender === "bot" ? (
          <BotMessage key={index} chat={msg} />
        ) : (
          <UserMessage key={index} chat={msg} />
        )
      )}

      <UserInput setMessages={setMessages} />
    </div>
  );
}
