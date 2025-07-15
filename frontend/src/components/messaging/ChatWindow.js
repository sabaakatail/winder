import React, { useState, useRef, useEffect } from "react";
import { Card, Input, Button, Avatar, Space, Typography, Divider } from "antd";
import { 
  SendOutlined, 
  MinusOutlined, 
  CloseOutlined, 
  UserOutlined 
} from "@ant-design/icons";

const { Text } = Typography;

function ChatWindow({ 
  userId, 
  userName, 
  isOpen, 
  isMinimized, 
  onClose, 
  onMinimize, 
  onMaximize,
  position = { bottom: 20, right: 20 }
}) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    // Mock messages for demonstration - remove when implementing real messaging
    {
      id: 1,
      senderId: userId,
      content: "Hey! How are you?",
      createdAt: new Date(Date.now() - 60000 * 5).toISOString(),
      senderName: userName
    },
    {
      id: 2,
      senderId: "currentUser", // This would be the current user's ID
      content: "Hi! I'm good, thanks for asking!",
      createdAt: new Date(Date.now() - 60000 * 3).toISOString(),
      senderName: "You"
    }
  ]);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!isMinimized && isOpen) {
      inputRef.current?.focus();
    }
  }, [isMinimized, isOpen]);

  const handleSendMessage = () => {
    if (message.trim()) {
      // Mock message sending - replace with actual API call later
      const newMessage = {
        id: Date.now(),
        senderId: "currentUser",
        content: message.trim(),
        createdAt: new Date().toISOString(),
        senderName: "You"
      };
      setMessages(prev => [...prev, newMessage]);
      setMessage("");
      
      // TODO: Replace with actual API call
      // await sendMessage(userId, message.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!isOpen) return null;

  const chatStyle = {
    position: "fixed",
    bottom: position.bottom,
    right: position.right,
    width: isMinimized ? 300 : 350,
    height: isMinimized ? 50 : 400,
    zIndex: 1000,
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    borderRadius: "8px 8px 0 0",
    overflow: "hidden",
    transition: "all 0.3s ease"
  };

  return (
    <div style={chatStyle}>
      <Card 
        bodyStyle={{ padding: 0, height: "100%" }}
        style={{ height: "100%", border: "1px solid #d9d9d9" }}
      >
        {/* Header */}
        <div style={{
          padding: "12px 16px",
          borderBottom: "1px solid #f0f0f0",
          background: "#667eea",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <Space>
            <Avatar size="small" icon={<UserOutlined />} style={{ backgroundColor: "#fff", color: "#667eea" }} />
            <Text strong style={{ fontSize: "14px", color: "white" }}>{userName}</Text>
          </Space>
          <Space>
            <Button 
              type="text" 
              size="small" 
              icon={<MinusOutlined />}
              onClick={isMinimized ? onMaximize : onMinimize}
              style={{ color: "white" }}
            />
            <Button 
              type="text" 
              size="small" 
              icon={<CloseOutlined />}
              onClick={onClose}
              style={{ color: "white" }}
            />
          </Space>
        </div>

        {/* Messages Area - only show when not minimized */}
        {!isMinimized && (
          <>
            <div style={{
              height: "280px",
              overflowY: "auto",
              padding: "16px",
              background: "#fff"
            }}>
              {messages.map((msg) => (
                <div key={msg.id} style={{ marginBottom: "12px" }}>
                  <div style={{
                    display: "flex",
                    justifyContent: msg.senderName === "You" ? "flex-end" : "flex-start"
                  }}>
                    <div style={{
                      maxWidth: "70%",
                      padding: "8px 12px",
                      borderRadius: "12px",
                      background: msg.senderName === "You" ? "#667eea" : "#f0f0f0",
                      color: msg.senderName === "You" ? "white" : "black"
                    }}>
                      <Text style={{ 
                        color: msg.senderName === "You" ? "white" : "inherit",
                        fontSize: "14px"
                      }}>
                        {msg.content}
                      </Text>
                      <div style={{
                        fontSize: "11px",
                        opacity: 0.7,
                        marginTop: "4px",
                        textAlign: "right"
                      }}>
                        {formatTime(msg.createdAt)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <Divider style={{ margin: 0 }} />

            {/* Input Area */}
            <div style={{
              padding: "12px",
              background: "#f8f9ff"
            }}>
              <Input.Group compact>
                <Input
                  ref={inputRef}
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  style={{ 
                    width: "calc(100% - 40px)",
                    borderColor: "#d9d9ff"
                  }}
                />
                <Button 
                  type="primary" 
                  icon={<SendOutlined />}
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  style={{
                    background: "#667eea",
                    borderColor: "#667eea"
                  }}
                />
              </Input.Group>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}

export default ChatWindow;
