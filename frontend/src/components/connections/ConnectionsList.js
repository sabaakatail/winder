import React from 'react';
import { List, Avatar, Button, Card } from 'antd';
import { UserOutlined, DisconnectOutlined } from '@ant-design/icons';

function ConnectionsList({ connections, onDisconnect, loading }) {
  return (
    <Card title={`My Connections (${connections.length})`}>
      <List
        loading={loading}
        dataSource={connections}
        renderItem={(connectionId) => (
          <List.Item
            actions={[
              <Button 
                danger 
                size="small"
                icon={<DisconnectOutlined />}
                onClick={() => onDisconnect(connectionId)}
              >
                Remove
              </Button>
            ]}
          >
            <List.Item.Meta
              avatar={<Avatar icon={<UserOutlined />} />}
              title={`User ${connectionId}`}
              description="Connected"
            />
            {/* Note: Backend only returns user IDs for connections. 
                To show names and pictures, we'd need the backend to return 
                more detailed user information or make additional API calls. */}
          </List.Item>
        )}
      />
    </Card>
  );
}

export default ConnectionsList;
