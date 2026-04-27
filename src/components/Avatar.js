import React from "react";
import "./Avatar.css";

function Avatar({ initials, color }) {
  return (
    <div className="avatar" style={{ background: color }}>
      {initials}
    </div>
  );
}

export default Avatar;
