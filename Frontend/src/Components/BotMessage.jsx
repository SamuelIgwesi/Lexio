import logo from "../assets/logo.png";
import ReactMarkdown from "react-markdown";

export default function BotMessage({ chat }) {
  return (
    <article className="message-row assistant-row">
      <img src={logo} alt="" className="bot-icon" />
      <div className="assistant-bubble markdown-content"><ReactMarkdown>{chat.text}</ReactMarkdown></div>
    </article>
  );
}
