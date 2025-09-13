import React from "react";

const ChatLists = ({ chats }) => {
  const user = localStorage.getItem("user");

  // ✅ Correct way: destructure props
  function SenderChat({ message, username, avatar }) {
    return (
      <div className="chat_sender">
        <img src={avatar} alt="" />
        <p>
          <strong>{username}</strong> {message}
        </p>
      </div>
    );
  }

  function ReceiverChat({ message, username, avatar }) {
    return (
      <div className="chat_reciver">
        <img src={avatar} alt="" />
        <p>
          <strong>{username}</strong> {message}
        </p>
      </div>
    );
  }

  return (
    <div className="chats_list">
      {Array.isArray(chats) &&
        chats.map((chat, index) => {
          if (chat.user === user) {
            return (
              <SenderChat
                key={index}
                message={chat.message}
                username={chat.user}
                avatar={chat.avatar}
              />
            );
          }
          return (
            <ReceiverChat
              key={index}
              message={chat.message}
              username={chat.user}
              avatar={chat.avatar}
            />
          );
        })}
    </div>
  );
};

export default ChatLists;
