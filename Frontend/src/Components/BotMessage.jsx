import logo from "../assets/logo.png";

export default function BotMessage({ chat }) {
  return (
    <div className="bot-message">
      <img src={logo} alt="LexAI Logo" className="bot-icon" />
      <p>{chat.text}</p>
    </div>
  );
}
