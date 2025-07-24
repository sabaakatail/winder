import React, { useState } from "react";
import { Row, Col, Typography } from "antd";
import { MessageOutlined } from "@ant-design/icons";

const { Title } = Typography;

function ChatsPage() {
  const [selectedChatId, setSelectedChatId] = useState(null);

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
          
          <div style={{ padding: "16px" }}>
            {/* Chat list will go here */}
            <div style={{
              textAlign: "center",
              color: "#8c8c8c",
              padding: "40px 20px"
            }}>
              Loading chats...
            </div>
          </div>
        </Col>

        {/* Right Column - Chat Window */}
        <Col xs={24} md={16} style={{
          background: "#fff",
          height: "100%",
          display: "flex",
          flexDirection: "column"
        }}>
          {selectedChatId ? (
            <div style={{ 
              flex: 1,
              display: "flex",
              flexDirection: "column"
            }}>
              {/* Chat content will go here */}
              <div style={{
                padding: "16px",
                borderBottom: "1px solid #e8e8e8",
                background: "#667eea",
                color: "white"
              }}>
                <Title level={5} style={{ margin: 0, color: "white" }}>
                  Chat #{selectedChatId}
                </Title>
              </div>
              
              <div style={{
                flex: 1,
                padding: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#8c8c8c"
              }}>
                Chat window will be implemented here
              </div>
            </div>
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
