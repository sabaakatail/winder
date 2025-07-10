import React, { useRef } from "react";
import { Card, Button, Tooltip } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

function ProfilePictureCard({ profile, onEdit, onDelete, loading, onEditName }) {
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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginTop: 8 }}>
          <h3 style={{ margin: 0 }}>
            {profile ? `${profile.firstName} ${profile.lastName}` : "-"}
          </h3>
          <Tooltip title="Edit name">
            <Button
              icon={<EditOutlined />}
              size="small"
              style={{ marginLeft: 8 }}
              type="text"
              onClick={onEditName}
            />
          </Tooltip>
        </div>
      </div>
    </Card>
  );
}

export default ProfilePictureCard;

//TODO: Fix the avatar display when no picture is set
//TODO: Move the edit/delete buttons above the image or somewhere else so the pic is not covered
//TODO: Consider changing the PUT for this to PATCH if only the name is being updated - in case image transmission is heavy