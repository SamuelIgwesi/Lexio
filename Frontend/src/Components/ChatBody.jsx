import { useEffect, useRef } from "react";
import BotMessage from "./BotMessage.jsx";
import UserMessage from "./UserMessage.jsx";
import UserInput from "./UserInput.jsx";

const exampleQuestions = [
  "What are my fundamental rights?",
  "What does the Constitution say about free speech?",
  "How is the Nigerian government structured?",
  "What does a fair hearing mean?",
];

function ConversationMessage({ message, onRetry }) {
  if (message.sender === "user") {
    return <UserMessage chat={message} />;
  }

  if (message.sender === "error") {
    return (
      <div className="error-message" role="alert">
        <div>
          <strong>We could not get a response.</strong>
          <p>Check your connection and try again.</p>
        </div>
        <button type="button" onClick={() => onRetry(message.text)}>
          Retry
        </button>
      </div>
    );
  }

  return <BotMessage chat={message} />;
}

export default function ChatBody({ messages, loading, onSend, onRetry }) {
  const endOfMessages = useRef(null);

  // Keep the newest message visible after a reply or loading state change.
  useEffect(() => {
    endOfMessages.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  return (
    <section className="chat-layout" aria-label="Conversation">
      <div className="chat-scroll-area">
        {messages.length === 0 ? (
          <div className="empty-state">
            <h2>Ask about the Constitution</h2>
            <p className="empty-description">
              Choose an example or write your own question below.
            </p>
            <p className="examples-label">Example questions</p>
            <div className="example-grid" aria-label="Example questions">
              {exampleQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => onSend(question)}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div
            className="message-list"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message) => (
              <ConversationMessage
                key={message.id}
                message={message}
                onRetry={onRetry}
              />
            ))}
            {loading && (
              <div
                className="typing-indicator"
                role="status"
                aria-label="Lexio is preparing an answer"
              >
                <span />
                <span />
                <span />
                <span className="typing-label">Preparing an answer...</span>
              </div>
            )}
            <div ref={endOfMessages} />
          </div>
        )}
      </div>
      <UserInput onSend={onSend} loading={loading} />
    </section>
  );
}
