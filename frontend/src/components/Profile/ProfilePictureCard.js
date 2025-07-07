import React, { useRef } from "react";
import { Card, Button, Tooltip } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

function ProfilePictureCard({ profile, onEdit, onDelete, loading }) {
  const fileInputRef = useRef();

  const handleEditClick = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && onEdit) {
      onEdit(file);
      e.target.value = null;
    }
  };

  return (
    <Card title="Profile Picture & Name">
      <div style={{ position: "relative", textAlign: "center" }}>
        <div style={{ display: "inline-block", position: "relative" }}>
          {profile?.profilePictureUrl ? (
            <img
              src={profile.profilePictureUrl}
              alt="Profile"
              style={{ width: 120, borderRadius: "50%", marginBottom: 16 }}
            />
          ) : (
            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                background: "#eee",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 48,
                color: "#bbb",
                margin: "0 auto 16px auto",
              }}
            >
              <span role="img" aria-label="avatar">👤</span>
            </div>
          )}
          {/* Overlay buttons */}
          <div style={{ position: "absolute", top: 8, right: 8, display: "flex", gap: 4 }}>
            <Tooltip title="Edit picture">
              <Button
                icon={<EditOutlined />}
                size="small"
                onClick={handleEditClick}
                loading={loading}
              />
            </Tooltip>
            {profile?.profilePictureUrl && (
              <Tooltip title="Delete picture">
                <Button
                  icon={<DeleteOutlined />}
                  size="small"
                  danger
                  onClick={onDelete}
                  loading={loading}
                />
              </Tooltip>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            ref={fileInputRef}
            onChange={handleFileChange}
          />
        </div>
        <h3 style={{ marginTop: 8 }}>
          {profile ? `${profile.firstName} ${profile.lastName}` : "-"}
        </h3>
      </div>
    </Card>
  );
}

export default ProfilePictureCard;
