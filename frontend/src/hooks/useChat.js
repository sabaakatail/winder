import { useState, useEffect, useCallback } from "react";
import { message } from "antd";

export const useChat = (connectionId, userName) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chatId, setChatId] = useState(null);
  const [otherUserId, setOtherUserId] = useState(null);

  // Initialize chat - calls your ChatService backend
  const initializeChat = useCallback(async () => {
    if (!connectionId) return;
    
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      
      // Call your backend: GET /v1/api/chats/{connectionId}
      const response = await fetch(`/v1/api/chats/${connectionId}`, { headers });
      if (response.ok) {
        const chatData = await response.json(); // ChatDTO from your ChatService
        setChatId(chatData.chatId);
        setOtherUserId(chatData.otherUserId);
        setMessages(chatData.messages || []);
      } else {
        message.error("Failed to load chat");
      }
    } catch (error) {
      console.error("Error loading chat:", error);
      message.error("Failed to load chat");
    } finally {
      setLoading(false);
    }
  }, [connectionId]);

  // Send message - calls your MessageService backend
  const sendMessage = useCallback(async (content) => {
    if (!content.trim() || !chatId) return false;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`/v1/api/chats/${chatId}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ content: content.trim() })
      });
      
      if (response.ok) {
        const newMessage = await response.json(); // MessageDTO from your MessageService
        setMessages(prev => [...prev, newMessage]);
        return true;
      } else {
        message.error("Failed to send message");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      message.error("Failed to send message");
    }
    return false;
  }, [chatId]);

  // Refresh chat by re-fetching messages
  const refreshChat = useCallback(() => {
    initializeChat();
  }, [initializeChat]);

  // Initialize chat when connectionId changes
  useEffect(() => {
    if (connectionId) {
      initializeChat();
    }
  }, [initializeChat, connectionId]);

  return {
    messages,
    loading,
    isConnected: !!connectionId, // Connected if we have a connectionId
    sendMessage,
    refreshChat,
    chatId,
    otherUserId
  };
};
