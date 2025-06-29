import React, { useEffect, useState } from "react";
import { Row, Col, Card, Spin, message, Modal, Button, Form, Select, Checkbox } from "antd";
import { useNavigate } from "react-router-dom";
import { useEnums } from "./EnumsContext";

function MyProfilePage() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [about, setAbout] = useState(null);
  const [bio, setBio] = useState(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [form] = Form.useForm();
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

  // Handler to open modal and prefill form
  const openEditModal = () => {
    form.setFieldsValue({
      ownExperienceLevel: bio?.ownExperienceLevel || undefined,
      ownPace: bio?.ownPace || undefined,
      ownRegion: bio?.ownRegion || undefined,
      ownLanguages: bio?.ownLanguages || [],
      ownHikeTypes: bio?.ownHikeTypes || [],
    });
    setEditModalVisible(true);
  };

  // Handler for form submit
  const handleEditSubmit = async (values) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };
      const response = await fetch("/v1/api/me/bio", {
        method: "PUT",
        headers,
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Failed to update bio");
      const updatedBio = await response.json();
      setBio(updatedBio);
      setEditModalVisible(false);
      message.success("Bio updated successfully");
    } catch (e) {
      message.error("Failed to update bio");
    } finally {
      setLoading(false);
    }
  };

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
          <Card title="Bio Data" extra={<Button onClick={openEditModal}>Edit</Button>}>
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
          <Modal
            title="Edit Bio Data"
            open={editModalVisible}
            onCancel={() => setEditModalVisible(false)}
            footer={null}
            destroyOnClose
          >
            <Form
              form={form}
              layout="vertical"
              initialValues={{
                ownExperienceLevel: bio?.ownExperienceLevel,
                ownPace: bio?.ownPace,
                ownRegion: bio?.ownRegion,
                ownLanguages: bio?.ownLanguages,
                ownHikeTypes: bio?.ownHikeTypes,
              }}
              onFinish={handleEditSubmit}
            >
              <Form.Item name="ownExperienceLevel" label="Experience Level">
                <Select placeholder="Select Experience Level">
                  {enums.experienceLevels.map((opt) => (
                    <Select.Option key={opt.name} value={opt.name}>
                      {opt.displayName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item name="ownPace" label="Pace">
                <Select placeholder="Select Pace">
                  {enums.paceOptions.map((opt) => (
                    <Select.Option key={opt.name} value={opt.name}>
                      {opt.displayName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item name="ownRegion" label="Region">
                <Select placeholder="Select Region">
                  {enums.regionOptions.map((opt) => (
                    <Select.Option key={opt.name} value={opt.name}>
                      {opt.displayName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item name="ownLanguages" label="Languages">
                <Checkbox.Group
                  options={enums.languageOptions.map((opt) => ({
                    label: opt.displayName,
                    value: opt.name,
                  }))}
                />
              </Form.Item>
              <Form.Item name="ownHikeTypes" label="Hike Types">
                <Checkbox.Group
                  options={enums.hikeTypeOptions.map((opt) => ({
                    label: opt.displayName,
                    value: opt.name,
                  }))}
                />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit" loading={loading} block>
                  Save
                </Button>
              </Form.Item>
            </Form>
          </Modal>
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
