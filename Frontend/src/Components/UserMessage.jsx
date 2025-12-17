// UserMessage component to display user messages, receiving 'chat' as a prop from ChatBody
export default function userMessage({ chat }) {
  return (
    <div className="user-message">
      <p>{chat.text}</p>
    </div>
  );
}
