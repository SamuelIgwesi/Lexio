import logo from "../assets/logo.png";

export default function ChatHeader() {
  return (
    <header className="chat-header">
      <img src={logo} alt="LexAI Logo" className="logo" />
      <div>
        <h1>LexAI Chat</h1>
        <h5>Online</h5>
      </div>
    </header>
  );
}
