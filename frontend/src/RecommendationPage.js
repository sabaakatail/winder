import React, { useEffect, useState } from "react";
import { Card, Button, Spin, message, List, Empty } from "antd";
import { useNavigate } from "react-router-dom";
import Avatar from "./components/Avatar";

function RecommendationPage() {
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);
  const [dismissing, setDismissing] = useState({});
  const [connecting, setConnecting] = useState({});
  const [requestSent, setRequestSent] = useState({});
  const navigate = useNavigate();

  // Fetch recommendations
  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await fetch("/v1/api/recommendations", { headers });
      if (!res.ok) throw new Error("Failed to fetch recommendations");
      const ids = await res.json();

      // Fetch user info for each recommended user
      const users = await Promise.all(
        ids.map(async id => {
          const userRes = await fetch(`/v1/api/users/${id}`, { headers });
          if (!userRes.ok) return { id, firstName: "Unknown", lastName: "", profilePictureUrl: null };
          const data = await userRes.json();
          return { id, ...data };
        })
      );
      setRecommendations(users);
    } catch (e) {
      message.error("Failed to load recommendations. Please log in again.");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const handleDismiss = async (id) => {
    setDismissing((prev) => ({ ...prev, [id]: true }));
    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await fetch(`/v1/api/recommendations/${id}/dismiss`, {
        method: "POST",
        headers,
      });
      if (!res.ok) throw new Error("Failed to dismiss recommendation");
      setRecommendations((prev) => prev.filter((user) => user.id !== id));
      message.success("Recommendation dismissed");
    } catch (e) {
      message.error("Failed to dismiss recommendation");
    } finally {
      setDismissing((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleConnect = async (id) => {
    setConnecting((prev) => ({ ...prev, [id]: true }));
    try {
      const token = localStorage.getItem("token");
      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };
      const res = await fetch("/v1/api/connections", {
        method: "POST",
        headers,
        body: JSON.stringify({ recipientId: id }),
      });
      if (!res.ok) throw new Error("Failed to send connection request");
      message.success("Connection request sent");
      setRequestSent((prev) => ({ ...prev, [id]: true }));
    } catch (e) {
      message.error("Failed to send connection request");
    } finally {
      setConnecting((prev) => ({ ...prev, [id]: false }));
    }
  };

  if (loading) return <Spin style={{ display: "block", margin: "100px auto" }} />;

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 24 }}>
      <Card title="Recommendations">
        {recommendations.length === 0 ? (
          <Empty description="No recommendations available." />
        ) : (
          <List
            dataSource={recommendations}
            renderItem={user => (
              <List.Item
                actions={
                  requestSent[user.id]
                    ? [<span style={{ color: '#52c41a', fontWeight: 500 }}>Request Sent</span>]
                    : [
                        <Button
                          type="primary"
                          loading={!!connecting[user.id]}
                          onClick={() => handleConnect(user.id)}
                          disabled={!!connecting[user.id] || !!dismissing[user.id]}
                        >
                          Connect
                        </Button>,
                        <Button
                          danger
                          loading={!!dismissing[user.id]}
                          onClick={() => handleDismiss(user.id)}
                          disabled={!!connecting[user.id] || !!dismissing[user.id]}
                        >
                          Dismiss
                        </Button>
                      ]
                }
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <Avatar
                    firstName={user.firstName}
                    lastName={user.lastName}
                    profilePictureUrl={user.profilePictureUrl}
                    hideName
                  />
                  <a
                    href={"/user/" + user.id}
                    onClick={e => {
                      e.preventDefault();
                      navigate(`/user/${user.id}`);
                    }}
                    style={{ fontWeight: 500, fontSize: 16 }}
                  >
                    {user.firstName || "Unknown"} {user.lastName || ""}
                  </a>
                </div>
              </List.Item>
            )}
          />
        )}
      </Card>
    </div>
  );
}

export default RecommendationPage;
