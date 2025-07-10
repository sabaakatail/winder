import React, { useEffect, useState } from "react";
import { Card, Button, Spin, message, List, Empty } from "antd";
import { useNavigate } from "react-router-dom";

function RecommendationPage() {
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);
  const [dismissing, setDismissing] = useState({});
  const [connecting, setConnecting] = useState({});
  const [requestSent, setRequestSent] = useState({});
  const navigate = useNavigate();

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await fetch("/v1/api/recommendations", { headers });
      if (!res.ok) throw new Error("Failed to fetch recommendations");
      const ids = await res.json();
      setRecommendations(ids);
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
      setRecommendations((prev) => prev.filter((rid) => rid !== id));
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
            renderItem={id => (
              <List.Item
                actions={
                  requestSent[id]
                    ? [<span style={{ color: '#52c41a', fontWeight: 500 }}>Request Sent</span>]
                    : [
                        <Button
                          type="primary"
                          loading={!!connecting[id]}
                          onClick={() => handleConnect(id)}
                          disabled={!!connecting[id] || !!dismissing[id]}
                        >
                          Connect
                        </Button>,
                        <Button
                          danger
                          loading={!!dismissing[id]}
                          onClick={() => handleDismiss(id)}
                          disabled={!!connecting[id] || !!dismissing[id]}
                        >
                          Dismiss
                        </Button>
                      ]
                }
              >
                <span>User ID: {id}</span>
              </List.Item>
            )}
          />
        )}
      </Card>
    </div>
  );
}

export default RecommendationPage;
