import React, { useEffect, useState } from "react";
import { Row, Col, Card, Spin, message, Space } from "antd";
import { useParams, useNavigate } from "react-router-dom";
import Avatar from "./components/Avatar";
import AboutMeCard from "./components/Profile/AboutMeCard";
import BioDataCard from "./components/Profile/BioDataCard";
import MessageButton from "./components/messaging/MessageButton";
import { useEnums } from "./EnumsContext";
import { useConnections } from "./hooks/useConnections";

function UserPage() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [about, setAbout] = useState(null);
  const [bio, setBio] = useState(null);
  const navigate = useNavigate();
  const { enums } = useEnums();
  const { getConnectionId, isConnectedTo } = useConnections();

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("token");
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        const [profileRes, aboutRes, bioRes] = await Promise.all([
          fetch(`/v1/api/users/${id}`, { headers }).then((r) => r.json()),
          fetch(`/v1/api/users/${id}/profile`, { headers }).then((r) => r.json()),
          fetch(`/v1/api/users/${id}/bio`, { headers }).then((r) => r.json()),
        ]);
        setProfile(profileRes);
        setAbout(aboutRes);
        setBio(bioRes);
      } catch (e) {
        message.error("Failed to load user data.");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [id, navigate]);

  if (loading) return <Spin style={{ display: "block", margin: "100px auto" }} />;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <Card>
            <div style={{ textAlign: "center" }}>
              <Avatar
                firstName={profile?.firstName}
                lastName={profile?.lastName}
                profilePictureUrl={profile?.profilePictureUrl}
              />
              <div style={{ marginTop: 16 }}>
                <Space>
                  {isConnectedTo(parseInt(id)) && (
                    <MessageButton 
                      connectionId={getConnectionId(parseInt(id))}
                      userName={`${profile?.firstName} ${profile?.lastName}`}
                      type="primary"
                    />
                  )}
                </Space>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={16}>
          <AboutMeCard about={{ ...about, email: undefined }} enums={enums} hideEmail hideEdit />
          <BioDataCard bio={bio} enums={enums} hideEdit />
        </Col>
      </Row>
    </div>
  );
}

export default UserPage;


//TODO: Stop User from pageconnected to the Id that is not in their recommentations