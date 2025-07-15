import React, { useState, createContext, useContext } from "react";
import ChatWindow from "./ChatWindow";

// Create Context for messaging
const MessagingContext = createContext();

// Custom hook to use messaging context
export const useMessaging = () => {
  const context = useContext(MessagingContext);
  if (!context) {
    throw new Error('useMessaging must be used within a MessagingProvider');
  }
  return context;
};

function MessagingProvider({ children }) {
  const [openChats, setOpenChats] = useState([]);

  const openChat = (userId, userName) => {
    // Check if chat is already open
    const existingChat = openChats.find(chat => chat.userId === userId);
    if (existingChat) {
      // If minimized, maximize it
      if (existingChat.isMinimized) {
        setOpenChats(prev => 
          prev.map(chat => 
            chat.userId === userId 
              ? { ...chat, isMinimized: false }
              : chat
          )
        );
      }
      return;
    }

    // Calculate position for new chat window (stack them)
    const position = {
      bottom: 20,
      right: 20 + (openChats.length * 360) // Stack horizontally
    };

    const newChat = {
      userId,
      userName,
      isOpen: true,
      isMinimized: false,
      position
    };

    setOpenChats(prev => [...prev, newChat]);
  };

  const closeChat = (userId) => {
    setOpenChats(prev => prev.filter(chat => chat.userId !== userId));
  };

  const minimizeChat = (userId) => {
    setOpenChats(prev => 
      prev.map(chat => 
        chat.userId === userId 
          ? { ...chat, isMinimized: true }
          : chat
      )
    );
  };

  const maximizeChat = (userId) => {
    setOpenChats(prev => 
      prev.map(chat => 
        chat.userId === userId 
          ? { ...chat, isMinimized: false }
          : chat
      )
    );
  };

  const contextValue = {
    openChat,
    closeChat,
    minimizeChat,
    maximizeChat,
    openChats
  };

  return (
    <MessagingContext.Provider value={contextValue}>
      {children}
      
      {/* Render all open chat windows */}
      {openChats.map((chat) => (
        <ChatWindow
          key={chat.userId}
          userId={chat.userId}
          userName={chat.userName}
          isOpen={chat.isOpen}
          isMinimized={chat.isMinimized}
          position={chat.position}
          onClose={() => closeChat(chat.userId)}
          onMinimize={() => minimizeChat(chat.userId)}
          onMaximize={() => maximizeChat(chat.userId)}
        />
      ))}
    </MessagingContext.Provider>
  );
}

export default MessagingProvider;
