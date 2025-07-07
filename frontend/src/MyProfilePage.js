import React, { useEffect, useState } from "react";
import { Row, Col, Card, Spin, message, Modal, Button, Form, Select, Checkbox, Input, DatePicker } from "antd";
import { useNavigate } from "react-router-dom";
import { useEnums } from "./EnumsContext";
import { bioSchema } from "./schemas/bioSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import dayjs from "dayjs";
import ProfilePictureCard from "./components/Profile/ProfilePictureCard";
import AboutMeCard from "./components/Profile/AboutMeCard";
import BioDataCard from "./components/Profile/BioDataCard";
import { z } from "zod";


function MyProfilePage() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [about, setAbout] = useState(null);
  const [bio, setBio] = useState(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editAboutModalVisible, setEditAboutModalVisible] = useState(false);
  const [emailModalVisible, setEmailModalVisible] = useState(false);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
  const [editNameModalVisible, setEditNameModalVisible] = useState(false);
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

  const [aboutMeValue, setAboutMeValue] = useState("");
  const [birthDateValue, setBirthDateValue] = useState(null);
  const [genderValue, setGenderValue] = useState("");
  const [birthDateError, setBirthDateError] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [emailPassword, setEmailPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [nameError, setNameError] = useState({});
  const [submittingName, setSubmittingName] = useState(false);

  const navigate = useNavigate();
  const { enums, loading: enumsLoading } = useEnums();

  // Move fetchAll outside useEffect so it can be called elsewhere
  const fetchAll = async () => {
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
  };

  useEffect(() => {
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

  // Email change Zod schema for validation
  const emailChangeSchema = z.object({
    newEmail: z.string().email("Please enter a valid email address.").nonempty("Email is required"),
    password: z.string().nonempty("Password is required"),
  });

  // Handler for email change (with zod validation)
  const handleEmailChange = async () => {
    setEmailError({});
    // Use zod for validation
    const result = emailChangeSchema.safeParse({ newEmail, password: emailPassword });
    if (!result.success) {
      const fieldErr = result.error.flatten().fieldErrors;
      setEmailError(fieldErr);
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };
      const response = await fetch("/v1/api/me/email", {
        method: "PUT",
        headers,
        body: JSON.stringify({ newEmail: newEmail, password: emailPassword }),
      });
      if (!response.ok) throw new Error("Failed to update email");
      setAbout(prev => ({ ...prev, email: newEmail }));
      // Log out user and clear JWT/user state after email change
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      sessionStorage.clear();
  
      navigate("/login", { replace: true, state: { message: "Your email was updated. Please log in with your new email address." } });
    } catch (e) {
      setEmailError({ general: "Failed to update email. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  // Password change Zod schema for validation
  const passwordChangeSchema = z.object({
    currentPassword: z.string().nonempty("Current password is required"),
    newPassword: z.string().nonempty("New password is required"),
  });

  // Handler for password change (with zod validation)
  const handlePasswordChange = async () => {
    setPasswordError({});
    // Use zod for validation
    const result = passwordChangeSchema.safeParse({ currentPassword, newPassword });
    if (!result.success) {
      const fieldErr = result.error.flatten().fieldErrors;
      setPasswordError(fieldErr);
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };
      const response = await fetch("/v1/api/me/password", {
        method: "PUT",
        headers,
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (!response.ok) throw new Error("Failed to update password");
      // Log out user and clear JWT/user state after password change
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      sessionStorage.clear();
      navigate("/login", { replace: true, state: { message: "Your password was updated. Please log in with your new password." } });
    } catch (e) {
      setPasswordError({ general: "Failed to update password. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  // Handler for uploading profile picture
  const handleProfilePictureUpload = async (file) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch("/v1/api/me/profile-picture", {
        method: "PUT",
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: formData,
      });
      if (!response.ok) {
        throw new Error("Failed to upload profile picture");
      }
      message.success("Profile picture updated!");
      // Refresh profile data
      await fetchAll();
    } catch (e) {
      message.error("Failed to upload profile picture. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (profile) {
      setFirstName(profile.firstName || "");
      setLastName(profile.lastName || "");
    }
  }, [profile]);

  // Handler for name update
  const handleNameSubmit = async () => {
    let errors = {};
    if (!firstName.trim()) errors.firstName = "First name is required";
    if (!lastName.trim()) errors.lastName = "Last name is required";
    setNameError(errors);
    if (Object.keys(errors).length > 0) return;
    setSubmittingName(true);
    try {
      const token = localStorage.getItem("token");
      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };
      const response = await fetch("/v1/api/me/", {
        method: "PUT",
        headers,
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          profilePictureUrl: profile?.profilePictureUrl || null
        }),
      });
      if (!response.ok) throw new Error("Failed to update name");
      message.success("Name updated!");
      await fetchAll();
      setEditNameModalVisible(false);
    } catch (e) {
      setNameError({ general: "Failed to update name. Please try again." });
    } finally {
      setSubmittingName(false);
    }
  };

  if (loading || enumsLoading)
    return <Spin style={{ display: "block", margin: "100px auto" }} />;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <ProfilePictureCard
            profile={profile}
            onEdit={handleProfilePictureUpload}
            onDelete={async () => {
              setLoading(true);
              try {
                const token = localStorage.getItem("token");
                const headers = token ? { Authorization: `Bearer ${token}` } : {};
                const response = await fetch("/v1/api/me/profile-picture", {
                  method: "DELETE",
                  headers,
                });
                if (!response.ok) throw new Error("Failed to delete profile picture");
                message.success("Profile picture deleted!");
                await fetchAll();
              } catch (e) {
                message.error("Failed to delete profile picture. Please try again.");
              } finally {
                setLoading(false);
              }
            }}
            loading={loading}
            onEditName={() => setEditNameModalVisible(true)}
          />
          <Modal
            title="Edit Name"
            open={editNameModalVisible}
            onCancel={() => setEditNameModalVisible(false)}
            onOk={handleNameSubmit}
            confirmLoading={submittingName}
            okText="Save"
          >
            <Form layout="vertical">
              <Form.Item
                label="First Name"
                validateStatus={nameError.firstName ? "error" : ""}
                help={nameError.firstName || ""}
              >
                <Input
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  disabled={submittingName}
                />
              </Form.Item>
              <Form.Item
                label="Last Name"
                validateStatus={nameError.lastName ? "error" : ""}
                help={nameError.lastName || ""}
              >
                <Input
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  disabled={submittingName}
                />
              </Form.Item>
              {nameError.general && (
                <div style={{ color: "red", marginBottom: 8, textAlign: "center" }}>{nameError.general}</div>
              )}
            </Form>
          </Modal>
          <div style={{ textAlign: "center", marginTop: 16 }}>
            <Button type="default" style={{ marginRight: 8, marginTop: 8 }} onClick={() => setEmailModalVisible(true)}>
              Change Email
            </Button>
            <Button type="default" style={{ marginTop: 8 }} onClick={() => setPasswordModalVisible(true)}>
              Change Password
            </Button>
          </div>
        </Col>
        <Col xs={24} md={16}>
          <AboutMeCard about={about} enums={enums} onEdit={openEditAboutModal} />
          <BioDataCard bio={bio} enums={enums} onEdit={openEditModal} />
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
            destroyOnHidden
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
          <Modal
            title="Change Email"
            open={emailModalVisible}
            onCancel={() => { setEmailModalVisible(false); setNewEmail(""); setEmailError({}); setEmailPassword(""); }}
            footer={null}
            destroyOnHidden
          >
            <Form layout="vertical" onFinish={handleEmailChange}>
              <Form.Item label="Current Email">
                <Input value={about?.email || ""} disabled />
              </Form.Item>
              <Form.Item
                label="New Email"
                validateStatus={emailError.newEmail ? "error" : ""}
                help={emailError.newEmail || ""}
              >
                <Input
                  value={newEmail}
                  onChange={e => setNewEmail(e.target.value)}
                  placeholder="Enter new email address"
                  type="email"
                />
              </Form.Item>
              <Form.Item
                label="Existing Password For Confirmation"
                validateStatus={emailError.password ? "error" : ""}
                help={emailError.password || ""}
              >
                <Input.Password
                  value={emailPassword}
                  onChange={e => setEmailPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </Form.Item>
              {emailError.general && (
                <div style={{ color: 'red', marginBottom: 8, textAlign: 'center' }}>{emailError.general}</div>
              )}
              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Update Email
                </Button>
              </Form.Item>
              <div style={{ color: '#555', marginTop: 8, textAlign: 'center', fontSize: 13 }}>
                Upon successful update of email, you will be logged out. You should then log back in with your new email address.
              </div>
            </Form>
          </Modal>
          <Modal
            title="Change Password"
            open={passwordModalVisible}
            onCancel={() => { setPasswordModalVisible(false); setCurrentPassword(""); setNewPassword(""); setPasswordError({}); }}
            footer={null}
            destroyOnHidden
          >
            <Form layout="vertical" onFinish={handlePasswordChange}>
              <Form.Item
                label="Current Password"
                validateStatus={passwordError.currentPassword ? "error" : ""}
                help={passwordError.currentPassword || ""}
              >
                <Input.Password
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  placeholder="Enter your current password"
                />
              </Form.Item>
              <Form.Item
                label="New Password"
                validateStatus={passwordError.newPassword ? "error" : ""}
                help={passwordError.newPassword || ""}
              >
                <Input.Password
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="Enter your new password"
                />
              </Form.Item>
              {passwordError.general && (
                <div style={{ color: 'red', marginBottom: 8, textAlign: 'center' }}>{passwordError.general}</div>
              )}
              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Update Password
                </Button>
              </Form.Item>
              <div style={{ color: '#555', marginTop: 8, textAlign: 'center', fontSize: 13 }}>
                Upon successful update of password, you will be logged out. You should then log back in with your new password.
              </div>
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

