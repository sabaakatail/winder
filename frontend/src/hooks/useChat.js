import { useState, useEffect, useCallback } from "react";
import { message } from "antd";

export const useChat = (userId, userName) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chatId, setChatId] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);

  // Check if users are connected and get connection details
  const checkConnection = useCallback(async () => {
    if (!userId) return;
    
    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      
      // Get current user info first
      const meResponse = await fetch("/v1/api/me/", { headers });
      if (meResponse.ok) {
        const currentUser = await meResponse.json();
        setCurrentUserId(currentUser.id);
      }
      
      // Get all connections to check if this user is connected
      const response = await fetch("/v1/api/connections", { headers });
      if (response.ok) {
        const connectedUserIds = await response.json();
        const isUserConnected = connectedUserIds.includes(parseInt(userId));
        
        if (isUserConnected) {
          setIsConnected(true);
        } else {
          setIsConnected(false);
        }
      }
    } catch (error) {
      console.error("Error checking connection:", error);
      setIsConnected(false);
    }
  }, [userId]);

  // Initialize chat with mock messages for connected users
  const initializeChat = useCallback(async () => {
    if (!isConnected) return;
    
    const mockMessages = [
      {
        id: 1,
        senderId: parseInt(userId),
        content: "Hey! How are you?",
        createdAt: new Date(Date.now() - 60000 * 5).toISOString(),
        senderName: userName
      },
      {
        id: 2,
        senderId: currentUserId,
        content: "Hi! I'm good, thanks for asking!",
        createdAt: new Date(Date.now() - 60000 * 3).toISOString(),
        senderName: "You"
      }
    ];
    setMessages(mockMessages);
  }, [isConnected, currentUserId, userName, userId]);

  // Send a new message - PLACEHOLDER for future implementation
  const sendMessage = useCallback(async (content) => {
    if (!content.trim()) return false;

    // TODO: Implement when backend endpoint is ready
    const mockMessage = {
      id: Date.now(),
      senderId: currentUserId,
      content: content.trim(),
      createdAt: new Date().toISOString(),
      senderName: "You"
    };
    
    setMessages(prev => [...prev, mockMessage]);
    return true;
  }, [currentUserId]);

  // Check connection when userId changes
  useEffect(() => {
    checkConnection();
  }, [checkConnection]);

  // Initialize chat when connection is established
  useEffect(() => {
    if (isConnected && currentUserId) {
      initializeChat();
    }
  }, [isConnected, currentUserId, initializeChat]);

  return {
    messages,
    loading,
    isConnected,
    sendMessage,
    refreshChat: initializeChat,
    checkConnection
  };
};
