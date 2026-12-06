import ReactMarkdown from "react-markdown";

export default function BotMessage({ chat }) {
  return (
    <article className="message-row assistant-row">
      <div className="assistant-bubble">
        <span className="message-author">Lexio</span>
        <div className="markdown-content"><ReactMarkdown>{chat.text}</ReactMarkdown></div>
      </div>
    </article>
  );
}
