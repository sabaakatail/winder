import React, { useEffect, useState } from "react";
import { Row, Col, Card, Spin, message } from "antd";
import { useNavigate } from "react-router-dom";
import { useEnums } from "./EnumsContext";

function MyProfilePage() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [about, setAbout] = useState(null);
  const [bio, setBio] = useState(null);
  const navigate = useNavigate();
  const { enums, loading: enumsLoading } = useEnums();

  useEffect(() => {
    async function fetchAll() {
      try {
        const token = localStorage.getItem("token");
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        const [profileRes, aboutRes, bioRes] = await Promise.all([
          fetch("/v1/api/me/", { headers }).then((r) => r.json()),
          fetch("/v1/api/me/profile", { headers }).then((r) => r.json()),
          fetch("/v1/api/me/bio", { headers }).then((r) => r.json()),
        ]);
        setProfile(profileRes);
        setAbout(aboutRes);
        setBio(bioRes);
      } catch (e) {
        message.error("Failed to load profile data. Please log in again.");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, [navigate]);

  if (loading || enumsLoading)
    return <Spin style={{ display: "block", margin: "100px auto" }} />;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <Card title="Profile Picture & Name">
            <div style={{ textAlign: "center" }}>
              {profile?.profilePictureUrl && (
                <img
                  src={profile.profilePictureUrl}
                  alt="Profile"
                  style={{ width: 120, borderRadius: "50%", marginBottom: 16 }}
                />
              )}
              <h3>
                {profile ? `${profile.firstName} ${profile.lastName}` : "-"}
              </h3>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={16}>
          <Card title="About Me & Contact" style={{ marginBottom: 24 }}>
            <p>
              <b>About Me:</b> {about?.aboutMe}
            </p>
            <p>
              <b>Birth Date:</b> {about?.birthDate}
            </p>
            <p>
              <b>Gender:</b> {getDisplayName(about?.gender, enums.genderOptions)}
            </p>
            <p>
              <b>Email:</b> {about?.email}
            </p>
          </Card>
          <Card title="Bio Data">
            <p>
              <b>Experience Level:</b> {getDisplayName(bio?.ownExperienceLevel, enums.experienceLevels)}
            </p>
            <p>
              <b>Pace:</b> {getDisplayName(bio?.ownPace, enums.paceOptions)}
            </p>
            <p>
              <b>Region:</b> {getDisplayName(bio?.ownRegion, enums.regionOptions)}
            </p>
            <p>
              <b>Languages:</b> {Array.isArray(bio?.ownLanguages) ? bio.ownLanguages.map(lang => getDisplayName(lang, enums.languageOptions)).join(", ") : ""}
            </p>
            <p>
              <b>Hike Types:</b> {Array.isArray(bio?.ownHikeTypes) ? bio.ownHikeTypes.map(type => getDisplayName(type, enums.hikeTypeOptions)).join(", ") : ""}
            </p>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default MyProfilePage;

//Helper functions for getting display names for enums
function getDisplayName(name, enumOptions) {
  return enumOptions.find((opt) => opt.name === name)?.displayName || name || "-";
}
