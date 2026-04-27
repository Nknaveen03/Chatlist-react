import React, { useState } from "react";
import Avatar from "./Avatar";
import StarIcon from "./StarIcon";
import "./ContactItem.css";

function ContactItem({ name, message, time, starred, avatarColor, initials }) {
  const [isStarred, setIsStarred] = useState(starred);

  return (
    <div className="contact-item">
      <Avatar initials={initials} color={avatarColor} />

      <div className="contact-info">
        <p className="contact-name">{name}</p>
        <p className="contact-message">{message}</p>
      </div>

      <div className="contact-meta">
        <span className="contact-time">{time}</span>
        <button
          className="star-btn"
          onClick={() => setIsStarred((prev) => !prev)}
          title={isStarred ? "Unstar" : "Star"}
        >
          <StarIcon filled={isStarred} />
        </button>
      </div>
    </div>
  );
}

export default ContactItem;
