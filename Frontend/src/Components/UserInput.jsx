import { useRef } from "react";
import axios from "axios";
// Get setMessages props from chatBody.jsx
export default function UserInput({ setMessages }) {
  // Reference to the input field
  const inputRef = useRef();
  // Handle user input submission
  function handleFormSubmit(event) {
    event.preventDefault();

    const userInput = inputRef.current.value.trim();
    if (!userInput) return;
    inputRef.current.value = "";
    // Update messages state in ChatBody
    setMessages((prevMessages) => [
      ...prevMessages,
      { sender: "user", text: userInput },
    ]);
    axios
      .post("http://localhost:5000/chat", { message: userInput })
      .then((response) => {
        const botResponse = response.data;
        setMessages((prevMessages) => [
          ...prevMessages,
          { sender: "bot", text: botResponse },
        ]);
      });

    // setTimeout(
    //   () =>
    //     setMessages((prevMessages) => [
    //       ...prevMessages,
    //       { sender: "bot", text: "Thinking..." },
    //     ]),
    //   600
    // );
  }

  return (
    <form name="" action="#" className="user-input" onSubmit={handleFormSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Type your message..."
        required
      />
      <button>Send</button>
    </form>
  );
}
