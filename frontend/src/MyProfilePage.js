import React, { useEffect, useState } from "react";
import { Row, Col, Card, Spin, message } from "antd";
import { useNavigate } from "react-router-dom";

function MyProfilePage() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [about, setAbout] = useState(null);
  const [bio, setBio] = useState(null);
  const [regionEnums, setRegionEnums] = useState([]);
  const [hikeTypeEnums, setHikeTypeEnums] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchAll() {
      try {
        const token = localStorage.getItem("token");
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        const [profileRes, aboutRes, bioRes, regionRes, hikeTypeRes] = await Promise.all([
          //We don't explicitly define methods here, as GET is the default for fetch
          fetch("/v1/api/me/", { headers }).then((r) => r.json()),
          fetch("/v1/api/me/profile", { headers }).then((r) => r.json()),
          fetch("/v1/api/me/bio", { headers }).then((r) => r.json()),
          fetch("/v1/api/enums/region").then((r) => r.json()),
          fetch("/v1/api/enums/hike-type").then((r) => r.json()),
        ]);
        setProfile(profileRes);
        setAbout(aboutRes);
        setBio(bioRes);
        setRegionEnums(regionRes);
        setHikeTypeEnums(hikeTypeRes);
      } catch (e) {
        message.error("Failed to load profile data. Please log in again.");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, [navigate]);

  if (loading)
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
              <b>Gender:</b> {about?.gender}
            </p>
            <p>
              <b>Email:</b> {about?.email}
            </p>
          </Card>
          <Card title="Bio Data">
            <p>
              <b>Experience Level:</b> {bio?.ownExperienceLevel}
            </p>
            <p>
              <b>Pace:</b> {bio?.ownPace}
            </p>
            <p>
              <b>Region:</b> {getRegionDisplayName(bio?.ownRegion, regionEnums)}
            </p>
            <p>
              <b>Languages:</b> {bio?.ownLanguages && Array.from(bio.ownLanguages).join(", ")}
            </p>
            <p>
              <b>Hike Types:</b> {getHikeTypeDisplayNames(bio?.ownHikeTypes, hikeTypeEnums)}
            </p>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default MyProfilePage;

//Helper functions for getting display names for region and hike types

function getRegionDisplayName(regionName, regionEnums) {
  return regionEnums.find((r) => r.name === regionName)?.displayName || regionName;
}

function getHikeTypeDisplayNames(hikeTypeNames, hikeTypeEnums) {
  return Array.isArray(hikeTypeNames)
    ? hikeTypeNames.map(
        (name) => hikeTypeEnums.find((h) => h.name === name)?.displayName || name
      ).join(", ")
    : "";
}
