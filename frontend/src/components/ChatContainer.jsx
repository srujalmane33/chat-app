import React, { useEffect, useMemo, useRef } from 'react'
import { useChatActions, useIsMessagesLoading, useSelectedConversationMessages, useSelectedUser } from '../store/useChatStore';
import ChatHeader from './ChatHeader';
import MessageInput from './MessageInput';
import MessageSkeleton from './skeletons/MessageSkeleton';  
import { useAuthUser } from '../store/useAuthStore';
import ChatMessage from './ChatMessage';
import { formatMessageDateLabel } from '../lib/utils';
import { Sparkles } from 'lucide-react';

const ChatContainer = () => {

    const messages = useSelectedConversationMessages();
    const isMessagesLoading = useIsMessagesLoading();
    const selectedUser = useSelectedUser();
    const authUser = useAuthUser();
    const { getMessages } = useChatActions();
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (!selectedUser?._id) return;
        getMessages(selectedUser._id);
    },[selectedUser?._id, getMessages])    

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, [messages.length, selectedUser?._id]);

    const messageGroups = useMemo(() => {
        return messages.map((message, index) => {
            const previousMessage = messages[index - 1];
            const showDateSeparator =
                index === 0 ||
                new Date(previousMessage.createdAt).toDateString() !== new Date(message.createdAt).toDateString();

            return {
                message,
                showDateSeparator,
            };
        });
    }, [messages]);
    
    if (isMessagesLoading) {
        return (
        <div className='chat-surface flex-1 flex flex-col overflow-auto'>
            <ChatHeader />
            <MessageSkeleton />
            <MessageInput />
        </div>
        );
    }

  return (
      <div className='chat-surface flex-1 flex flex-col overflow-auto'>
          <ChatHeader />
          
          <div className='chat-stream scroll-fade flex-1 overflow-y-auto px-4 py-5 sm:px-6'>
              {messageGroups.length === 0 ? (
                  <div className="flex h-full min-h-[320px] items-center justify-center">
                      <div className="soft-pill max-w-md rounded-[28px] p-6 text-center">
                          <Sparkles className="mx-auto mb-4 size-5 text-primary" />
                          <h3 className="text-xl font-semibold tracking-tight">This thread is open.</h3>
                          <p className="mt-2 text-sm leading-6 text-base-content/65">
                              Say hello, drop an image, or start the first idea trail with {selectedUser.fullName}.
                          </p>
                      </div>
                  </div>
              ) : (
                  <div className='space-y-4'>
              {messageGroups.map(({ message, showDateSeparator }) => (
                  <React.Fragment key={message._id}>
                      {showDateSeparator && (
                          <div className="flex justify-center py-2">
                              <div className="message-day-separator rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-base-content/50">
                                  {formatMessageDateLabel(message.createdAt)}
                              </div>
                          </div>
                      )}
                  <ChatMessage
                      message={message}
                      authUserId={authUser._id}
                      authUserProfilePic={authUser.profilePic}
                      selectedUserProfilePic={selectedUser.profilePic}
                  />
                  </React.Fragment>
            ))}
                  </div>
              )}
              <div ref={messagesEndRef} />
            </div>

          <MessageInput />
          
    </div>
  )
}

export default ChatContainer;
