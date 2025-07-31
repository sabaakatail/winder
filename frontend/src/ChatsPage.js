import React, { useState, useRef } from "react";
import { Row, Col, Typography } from "antd";
import { MessageOutlined } from "@ant-design/icons";
import ChatList from "./components/chat/ChatList";
import ChatWindowContent from "./components/chat/ChatWindowContent";

const { Title } = Typography;

function ChatsPage() {
  const [selectedChat, setSelectedChat] = useState(null);
  const chatListRef = useRef();

  // Handle chat selection from ChatList
  const handleChatSelect = (chat) => {
    setSelectedChat(chat);
  };

  // Called after messages are loaded in ChatWindowContent so the read status can be updated
  const handleMessagesLoaded = () => {
    if (chatListRef.current && chatListRef.current.fetchChats) {
      chatListRef.current.fetchChats();
    }
  };

  return (
    <div style={{ 
      height: "calc(100vh - 64px)", 
      background: "#f5f5f5"
    }}>
      <Row style={{ height: "100%" }}>
        {/* Left Column - Chat List */}
        <Col xs={24} md={8} style={{
          borderRight: "1px solid #e8e8e8",
          background: "#fff",
          height: "100%",
          overflow: "auto"
        }}>
          <div style={{
            padding: "16px",
            borderBottom: "1px solid #e8e8e8",
            background: "#667eea",
            color: "white"
          }}>
            <Title level={4} style={{ 
              margin: 0, 
              color: "white",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}>
              <MessageOutlined />
              Messages
            </Title>
          </div>
          
          <ChatList ref={chatListRef} onChatSelect={handleChatSelect} />
        </Col>

        {/* Right Column - Chat Window */}
        <Col xs={24} md={16} style={{
          background: "#fff",
          height: "100%",
          display: "flex",
          flexDirection: "column"
        }}>
          {selectedChat ? (
            <ChatWindowContent selectedChat={selectedChat} onMessagesLoaded={handleMessagesLoaded} />
          ) : (
            <div style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              color: "#8c8c8c"
            }}>
              <MessageOutlined style={{ fontSize: "48px", marginBottom: "16px" }} />
              <Title level={4} style={{ color: "#8c8c8c" }}>
                Select a chat to start messaging
              </Title>
            </div>
          )}
        </Col>
      </Row>
    </div>
  );
}

export default ChatsPage;
