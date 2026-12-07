export default function UserMessage({ chat }) {
  return (
    <article className="message-row user-row">
      <div className="user-bubble">{chat.text}</div>
    </article>
  );
}
