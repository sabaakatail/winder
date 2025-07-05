import React from "react";
import { Card } from "antd";

function ProfilePictureCard({ profile }) {
  return (
    <Card title="Profile Picture & Name">
      <div style={{ textAlign: "center" }}>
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
        <h3>
          {profile ? `${profile.firstName} ${profile.lastName}` : "-"}
        </h3>
      </div>
    </Card>
  );
}

export default ProfilePictureCard;
