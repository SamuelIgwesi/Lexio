export default function ChatHeader({ onNewChat }) {
  return (
    <header className="chat-header">
      <div className="brand">
        <div className="brand-copy">
          <h1>Lexio</h1>
          <p>Nigerian Constitution guide</p>
        </div>
      </div>
      <button className="new-chat-button" type="button" onClick={onNewChat} aria-label="Start a new chat">
        New chat
      </button>
    </header>
  );
}
