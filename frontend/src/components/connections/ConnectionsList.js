import React from 'react';
import { List, Button, Card } from 'antd';
import { DisconnectOutlined } from '@ant-design/icons';
import Avatar from '../Avatar';

function ConnectionsList({ connections, onDisconnect, loading }) {
  return (
    <Card title={`My Connections (${connections.length})`}>
      <List
        loading={loading}
        dataSource={connections}
        renderItem={(connection) => (
          <List.Item
            actions={[
              <Button 
                danger 
                size="small"
                icon={<DisconnectOutlined />}
                onClick={() => onDisconnect(connection.id)}
              >
                Remove
              </Button>
            ]}
          >
            <List.Item.Meta
              avatar={
                <Avatar 
                  firstName={connection.firstName}
                  lastName={connection.lastName}
                  profilePictureUrl={connection.profilePictureUrl}
                  userId={connection.id}
                  linkToProfile={true}
                />
              }
            
            />
          </List.Item>
        )}
      />
    </Card>
  );
}

export default ConnectionsList;
