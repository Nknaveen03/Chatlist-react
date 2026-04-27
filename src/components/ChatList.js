import React, { useState } from "react";
import ContactItem from "./ContactItem";
import SearchIcon from "./SearchIcon";
import contacts from "../data/contacts";
import "./ChatList.css";

function ChatList() {
  const [search, setSearch] = useState("");

  const filtered = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(search.toLowerCase()) ||
      contact.message.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="chat-page">
      <div className="chat-wrapper">

        <div className="chat-card">

          <div className="search-bar">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
            <SearchIcon />
          </div>

          {filtered.length > 0 ? (
            filtered.map((contact) => (
              <ContactItem
                key={contact.id}
                id={contact.id}
                name={contact.name}
                message={contact.message}
                time={contact.time}
                starred={contact.starred}
                avatarColor={contact.avatarColor}
                initials={contact.initials}
              />
            ))
          ) : (
            <p className="no-results">No results found.</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default ChatList;
