import { useEffect, useRef } from "react";
import BotMessage from "./BotMessage.jsx";
import UserMessage from "./UserMessage.jsx";
import UserInput from "./UserInput.jsx";

const examples = [
  "What are my fundamental rights under the Constitution?",
  "What does the Constitution say about freedom of expression?",
  "How is the Nigerian government structured?",
  "What protections exist for a fair hearing?",
];

export default function ChatBody({ messages, loading, onSend, onRetry }) {
  const endOfMessages = useRef(null);

  useEffect(() => {
    endOfMessages.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  return (
    <section className="chat-layout" aria-label="Conversation">
      <div className="chat-scroll-area">
        {messages.length === 0 ? (
          <div className="empty-state">
            <span className="empty-mark" aria-hidden="true">L</span>
            <p className="eyebrow">CONSTITUTIONAL REFERENCE</p>
            <h2>What would you like to understand?</h2>
            <p className="empty-description">Ask a question about the Nigerian Constitution to get started.</p>
            <div className="example-grid" aria-label="Example questions">
              {examples.map((question) => (
                <button key={question} type="button" onClick={() => onSend(question)}>{question}<span aria-hidden="true">↗</span></button>
              ))}
            </div>
          </div>
        ) : (
          <div className="message-list" role="log" aria-live="polite" aria-relevant="additions">
            {messages.map((message) => {
              if (message.sender === "user") return <UserMessage key={message.id} chat={message} />;
              if (message.sender === "error") {
                return <div className="error-message" key={message.id} role="alert">
                  <div><strong>We couldn’t get a response.</strong><p>Check your connection and try again.</p></div>
                  <button type="button" onClick={() => onRetry(message.text)}>Retry</button>
                </div>;
              }
              return <BotMessage key={message.id} chat={message} />;
            })}
            {loading && <div className="typing-indicator" role="status" aria-label="Lexio is preparing an answer">
              <span /><span /><span /><span className="typing-label">Preparing an answer…</span>
            </div>}
            <div ref={endOfMessages} />
          </div>
        )}
      </div>
      <UserInput onSend={onSend} loading={loading} />
    </section>
  );
}
