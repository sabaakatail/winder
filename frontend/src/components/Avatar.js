import React from "react";

function Avatar({ firstName, lastName, profilePictureUrl, hideName }) {
  const displayName = [firstName, lastName].filter(Boolean).join(" ") || "Unknown";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      {profilePictureUrl ? (
        <img
          src={profilePictureUrl}
          alt="Profile"
          style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover" }}
        />
      ) : (
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: "#eee",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            color: "#bbb",
          }}
        >
          <span role="img" aria-label="avatar">👤</span>
        </div>
      )}
      {!hideName && (
        <span style={{ fontWeight: 500 }}>
          {displayName}
        </span>
      )}
    </div>
  );
}

export default Avatar;
