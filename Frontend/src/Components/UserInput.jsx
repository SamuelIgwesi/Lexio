import { useState } from "react";

export default function UserInput({ onSend, loading }) {
  const [value, setValue] = useState("");

  function submit(event) {
    event.preventDefault();
    const message = value.trim();
    if (!message || loading) return;
    setValue("");
    onSend(message);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div className="composer-wrap">
      <form className="user-input" onSubmit={submit}>
        <label className="sr-only" htmlFor="message-input">Your question</label>
        <textarea
          id="message-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about the Nigerian Constitution…"
          rows={1}
          aria-describedby="composer-hint"
          disabled={loading}
        />
        <button type="submit" disabled={loading || !value.trim()} aria-label="Send message">
          <span className="send-label">Send</span><span className="send-icon" aria-hidden="true">↑</span>
        </button>
      </form>
      <p id="composer-hint" className="composer-hint">Enter to send · Shift + Enter for a new line</p>
    </div>
  );
}
