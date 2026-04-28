import React from "react";
import { formatMessageTime } from "../lib/utils";

const ChatMessage = ({ message, authUserId, authUserProfilePic, selectedUserProfilePic }) => {
  const isOwnMessage = message.senderId === authUserId;

  return (
    <div className={`chat ${isOwnMessage ? "chat-end" : "chat-start"}`}>
      <div className="chat-image avatar">
        <div className="size-10 rounded-2xl border border-base-300/80 shadow-sm">
          <img
            src={isOwnMessage ? authUserProfilePic || "/avatar.png" : selectedUserProfilePic || "/avatar.png"}
            alt="profile pic"
          />
        </div>
      </div>

      <div className="chat-header mb-1 px-1">
        <time className="text-[11px] uppercase tracking-[0.18em] text-base-content/40">
          {formatMessageTime(message.createdAt)}
        </time>
      </div>
      <div
        className={`chat-bubble flex max-w-[min(78vw,28rem)] flex-col gap-2 border shadow-sm ${
          isOwnMessage
            ? "border-primary/10 bg-primary text-primary-content"
            : "border-base-300/80 bg-base-100 text-base-content"
        }`}
      >
        {message.image && (
          <img src={message.image} alt="Shared attachment" className="sm:max-w-[220px] rounded-xl" />
        )}
        {message.text && <p className="leading-6">{message.text}</p>}
      </div>
    </div>
  );
};

export default React.memo(ChatMessage);
