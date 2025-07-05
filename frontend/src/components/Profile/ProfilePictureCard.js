import React from "react";
import { Card } from "antd";

function ProfilePictureCard({ profile }) {
  return (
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
  );
}

export default ProfilePictureCard;
