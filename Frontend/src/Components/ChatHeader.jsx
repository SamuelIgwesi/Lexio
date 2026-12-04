import logo from "../assets/logo.png";

export default function ChatHeader({ onNewChat }) {
  return (
    <header className="chat-header">
      <div className="brand">
        <img src={logo} alt="" className="logo" />
        <div>
          <h1>Lexio</h1>
          <p>Understand the Nigerian Constitution</p>
        </div>
      </div>
      <button className="new-chat-button" type="button" onClick={onNewChat} aria-label="Start a new chat">
        <span aria-hidden="true">＋</span> New chat
      </button>
    </header>
  );
}
