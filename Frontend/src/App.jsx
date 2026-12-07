import { useRef, useState } from "react";
import axios from "axios";
import "./App.css";
import ChatHeader from "./Components/ChatHeader.jsx";
import ChatBody from "./Components/ChatBody.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);
  const controller = useRef(null);

  async function sendMessage(rawText, addUserMessage = true) {
    const message = rawText.trim();
    if (!message || loading) return;

    const currentRequest = ++requestId.current;
    controller.current = new AbortController();
    setLoading(true);
    if (addUserMessage) {
      setMessages((current) => [
        ...current,
        { id: `${currentRequest}-user`, sender: "user", text: message },
      ]);
    } else {
      setMessages((current) =>
        current.filter((item) => item.sender !== "error"),
      );
    }

    try {
      const response = await axios.post(
        `${API_URL}/chat`,
        { message },
        { signal: controller.current.signal },
      );
      if (requestId.current !== currentRequest) return;
      const answer =
        typeof response.data === "string"
          ? response.data
          : String(response.data ?? "");
      setMessages((current) => [
        ...current,
        { id: `${currentRequest}-assistant`, sender: "bot", text: answer },
      ]);
    } catch (error) {
      if (requestId.current !== currentRequest || axios.isCancel(error)) return;
      setMessages((current) => [
        ...current,
        { id: `${currentRequest}-error`, sender: "error", text: message },
      ]);
    } finally {
      if (requestId.current === currentRequest) {
        setLoading(false);
        controller.current = null;
      }
    }
  }

  function startNewChat() {
    requestId.current += 1;
    controller.current?.abort();
    controller.current = null;
    setLoading(false);
    setMessages([]);
  }

  return (
    <main className="app-shell">
      <ChatHeader onNewChat={startNewChat} />
      <p className="disclaimer">
        Lexio provides general information based on the Nigerian Constitution.
        It is not legal advice.
      </p>
      <ChatBody
        messages={messages}
        loading={loading}
        onSend={(message) => sendMessage(message)}
        onRetry={(message) => sendMessage(message, false)}
      />
    </main>
  );
}

export default App;
