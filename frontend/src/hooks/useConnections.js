import { useState, useEffect } from 'react';
import { message } from 'antd';

export function useConnections() {
  const [loading, setLoading] = useState(true);
  const [connections, setConnections] = useState([]);
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [outgoingRequests, setOutgoingRequests] = useState([]);

  const fetchConnections = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      
      const [connectionsRes, incomingRes, outgoingRes] = await Promise.all([
        fetch("/v1/api/connections", { headers }),
        fetch("/v1/api/connections/requests", { headers }),
        fetch("/v1/api/connections/sent", { headers })
      ]);

      // Fetch connection user details
      if (connectionsRes.ok) {
        const connectionIds = await connectionsRes.json();
        const connectionsWithDetails = await Promise.all(
          connectionIds.map(async id => {
            try {
              const userRes = await fetch(`/v1/api/users/${id}`, { headers });
              if (!userRes.ok) return { id, firstName: "Unknown", lastName: "User", profilePictureUrl: null };
              const userData = await userRes.json();
              return { id, ...userData };
            } catch (e) {
              return { id, firstName: "Unknown", lastName: "User", profilePictureUrl: null };
            }
          })
        );
        setConnections(connectionsWithDetails);
      }
      
      if (incomingRes.ok) setIncomingRequests(await incomingRes.json());
      if (outgoingRes.ok) setOutgoingRequests(await outgoingRes.json());
    } catch (error) {
      message.error("Failed to load connections");
    } finally {
      setLoading(false);
    }
  };

  const acceptRequest = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`/v1/api/connections/${id}/accept`, {
        method: 'PUT',
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      if (response.ok) {
        message.success("Connection request accepted");
        await fetchConnections();
        return true;
      } else {
        const errorText = await response.text();
        console.error('Accept request failed:', response.status, errorText);
        message.error(`Failed to accept request: ${response.status}`);
      }
    } catch (error) {
      console.error('Accept request error:', error);
      message.error("Failed to accept request");
    }
    return false;
  };

  const rejectRequest = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`/v1/api/connections/${id}/reject`, {
        method: 'PUT',
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      if (response.ok) {
        message.success("Connection request rejected");
        await fetchConnections();
        return true;
      } else {
        const errorText = await response.text();
        console.error('Reject request failed:', response.status, errorText);
        message.error(`Failed to reject request: ${response.status}`);
      }
    } catch (error) {
      console.error('Reject request error:', error);
      message.error("Failed to reject request");
    }
    return false;
  };

  const disconnect = async (targetUserId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`/v1/api/connections/${targetUserId}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      if (response.ok) {
        message.success("Connection removed");
        await fetchConnections();
        return true;
      }
    } catch (error) {
      message.error("Failed to remove connection");
    }
    return false;
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  return {
    loading,
    connections,
    incomingRequests,
    outgoingRequests,
    fetchConnections,
    acceptRequest,
    rejectRequest,
    disconnect
  };
}
