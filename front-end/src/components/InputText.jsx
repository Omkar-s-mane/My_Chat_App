import React, { useState } from "react";

const InputText = ({ addMessage }) => {
  const [message, setMessage] = useState("");

  const sendMessage = () => {
    if (!message.trim()) return; // prevent empty message
    addMessage({ message });
    setMessage(""); // clear after sending
  };

  return (
    <div className="inputtext_container">
      <textarea
        name="message"
        id="message"
        rows="3"
        placeholder="Input Message ..."
        value={message}   // ✅ controlled input
        onChange={(e) => setMessage(e.target.value)}
      ></textarea>
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default InputText;
