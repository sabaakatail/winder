import React, { useEffect, useState } from "react";
import { Row, Col, Card, Spin, message, Modal, Button, Form, Select, Checkbox, Input, DatePicker } from "antd";
import { useNavigate } from "react-router-dom";
import { useEnums } from "./EnumsContext";
import { bioSchema } from "./schemas/bioSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import dayjs from "dayjs";

const bioErrorMessages = {
  ownExperienceLevel: bioSchema.shape.ownExperienceLevel._def.message,
  ownPace: bioSchema.shape.ownPace._def.message,
  ownRegion: bioSchema.shape.ownRegion._def.message,
  ownLanguages: bioSchema.shape.ownLanguages._def.message,
  ownHikeTypes: bioSchema.shape.ownHikeTypes._def.message,
};

function MyProfilePage() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [about, setAbout] = useState(null);
  const [bio, setBio] = useState(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editAboutModalVisible, setEditAboutModalVisible] = useState(false);
  const [form] = Form.useForm();
  const {
    handleSubmit: handleBioSubmit,
    formState: { errors: bioErrors },
    watch,
    setValue,
    reset: resetBioForm,
  } = useForm({
    resolver: zodResolver(bioSchema),
    defaultValues: {
      ownExperienceLevel: bio?.ownExperienceLevel || "",
      ownPace: bio?.ownPace || "",
      ownRegion: bio?.ownRegion || "",
      ownLanguages: bio?.ownLanguages || [],
      ownHikeTypes: bio?.ownHikeTypes || [],
    },
  });

  // Remove react-hook-form and zod for About Me form
  const [aboutMeValue, setAboutMeValue] = useState("");
  const [birthDateValue, setBirthDateValue] = useState(null);
  const [genderValue, setGenderValue] = useState("");
  const [birthDateError, setBirthDateError] = useState("");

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
    resetBioForm({
      ownExperienceLevel: bio?.ownExperienceLevel || "",
      ownPace: bio?.ownPace || "",
      ownRegion: bio?.ownRegion || "",
      ownLanguages: bio?.ownLanguages || [],
      ownHikeTypes: bio?.ownHikeTypes || [],
    });
    setEditModalVisible(true);
  };

  useEffect(() => {
    // Prefill About Me modal values
    setAboutMeValue(about?.aboutMe || "");
    setBirthDateValue(about?.birthDate ? dayjs(about.birthDate) : null);
    setGenderValue(about?.gender || "");
  }, [about]);

  const openEditAboutModal = () => {
    setAboutMeValue(about?.aboutMe || "");
    setBirthDateValue(about?.birthDate ? dayjs(about.birthDate) : null);
    setGenderValue(about?.gender || "");
    setBirthDateError("");
    setEditAboutModalVisible(true);
  };

  // Handler for form submit
  const handleEditSubmit = handleBioSubmit(async (values) => {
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
  });

  const validateBirthDate = (date) => {
    if (!date) return "";
    const today = dayjs().startOf("day");
    if (!date.isBefore(today, "day")) {
      return "Birth date must be in the past.";
    }
    return "";
  };

  const handleBirthDateChange = (date) => {
    setBirthDateValue(date);
    setBirthDateError(validateBirthDate(date));
  };

  // Handler for About Me form submit (no validation)
  const handleEditAboutSubmit = async () => {
    const error = validateBirthDate(birthDateValue);
    setBirthDateError(error);
    if (error) return;
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };
      const values = {
        aboutMe: aboutMeValue,
        birthDate: birthDateValue ? birthDateValue.format("YYYY-MM-DD") : "",
        gender: genderValue,
      };
      const response = await fetch("/v1/api/me/profile", {
        method: "PUT",
        headers,
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Failed to update about me");
      const updatedAbout = await response.json();
      setAbout((prev) => ({
        ...updatedAbout,
        email: updatedAbout.email || prev?.email || ""
      }));
      setEditAboutModalVisible(false);
      message.success("About Me updated successfully");
    } catch (e) {
      message.error("Failed to update About Me");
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
          <Card title="About Me & Contact" style={{ marginBottom: 24 }} extra={<Button onClick={openEditAboutModal}>Edit</Button>}>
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
            destroyOnHidden
          >
            <Form
              layout="vertical"
              onFinish={handleEditSubmit}
            >
              <Form.Item
                label="Experience Level"
                validateStatus={bioErrors.ownExperienceLevel ? "error" : ""}
                help={bioErrors.ownExperienceLevel?.message || ""}
              >
                <Select
                  value={watch("ownExperienceLevel")}
                  onChange={(val) => setValue("ownExperienceLevel", val)}
                  placeholder="Select Experience Level"
                >
                  {enums.experienceLevels.map((opt) => (
                    <Select.Option key={opt.name} value={opt.name}>
                      {opt.displayName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item
                label="Pace"
                validateStatus={bioErrors.ownPace ? "error" : ""}
                help={bioErrors.ownPace?.message || ""}
              >
                <Select
                  value={watch("ownPace")}
                  onChange={(val) => setValue("ownPace", val)}
                  placeholder="Select Pace"
                >
                  {enums.paceOptions.map((opt) => (
                    <Select.Option key={opt.name} value={opt.name}>
                      {opt.displayName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item
                label="Region"
                validateStatus={bioErrors.ownRegion ? "error" : ""}
                help={bioErrors.ownRegion?.message || ""}
              >
                <Select
                  value={watch("ownRegion")}
                  onChange={(val) => setValue("ownRegion", val)}
                  placeholder="Select Region"
                >
                  {enums.regionOptions.map((opt) => (
                    <Select.Option key={opt.name} value={opt.name}>
                      {opt.displayName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item
                label="Languages"
                validateStatus={bioErrors.ownLanguages ? "error" : ""}
                help={bioErrors.ownLanguages?.message || ""}
              >
                <Checkbox.Group
                  options={enums.languageOptions.map((opt) => ({
                    label: opt.displayName,
                    value: opt.name,
                  }))}
                  value={watch("ownLanguages")}
                  onChange={(vals) => setValue("ownLanguages", vals)}
                />
              </Form.Item>
              <Form.Item
                label="Hike Types"
                validateStatus={bioErrors.ownHikeTypes ? "error" : ""}
                help={bioErrors.ownHikeTypes?.message || ""}
              >
                <Checkbox.Group
                  options={enums.hikeTypeOptions.map((opt) => ({
                    label: opt.displayName,
                    value: opt.name,
                  }))}
                  value={watch("ownHikeTypes")}
                  onChange={(vals) => setValue("ownHikeTypes", vals)}
                />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit" loading={loading} block>
                  Save
                </Button>
              </Form.Item>
            </Form>
          </Modal>
          <Modal
            title="Edit About Me & Contact"
            open={editAboutModalVisible}
            onCancel={() => setEditAboutModalVisible(false)}
            footer={null}
            destroyOnClose
          >
            <Form layout="vertical" onFinish={handleEditAboutSubmit}>
              <Form.Item label="About Me">
                <Input.TextArea
                  value={aboutMeValue}
                  onChange={e => setAboutMeValue(e.target.value)}
                  placeholder="Tell us about yourself"
                />
              </Form.Item>
              <Form.Item label="Birth Date" validateStatus={birthDateError ? "error" : ""} help={birthDateError}>
                <DatePicker
                  value={birthDateValue}
                  onChange={handleBirthDateChange}
                  format="YYYY-MM-DD"
                  style={{ width: "100%" }}
                  allowClear
                />
              </Form.Item>
              <Form.Item label="Gender">
                <Select
                  value={genderValue}
                  onChange={val => setGenderValue(val)}
                  placeholder="Select Gender"
                >
                  {enums.genderOptions.map(opt => (
                    <Select.Option key={opt.name} value={opt.name}>
                      {opt.displayName}
                    </Select.Option>
                  ))}
                </Select>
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

//TODO: Implement validation when a client makes a put request
//TODO: Password and Email change functionality
