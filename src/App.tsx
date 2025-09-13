import React, { useState } from "react";
import "./App.css";

type Contact = {
  id: number;
  name: string;
  status: string;
  type: "file" | "person";
};

// Generate 50 contacts with random types
const contactsData: Contact[] = Array.from({ length: 50 }, (_, i) => {
  const statuses = [
    "Active now",
    "Active 1 min ago",
    "Active 5 min ago",
    "Active 30 min ago",
    "Active 1 hour ago",
    "Active yesterday",
    "Active 3 days ago",
    "Active 1 week ago",
  ];
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
  const randomType = Math.random() > 0.5 ? "file" : "person";
  return {
    id: i + 1,
    name: `${randomType === "file" ? "File" : "User"} ${i + 1}`,
    status: randomStatus,
    type: randomType,
  };
});

const App: React.FC = () => {
  const [search, setSearch] = useState("");
  const [selectedMenu, setSelectedMenu] = useState<
    "all" | "files" | "people" | "settings"
  >("all");

  // Compute counts for badges
  const allCount = contactsData.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.status.toLowerCase().includes(search.toLowerCase())
  ).length;

  const filesCount = contactsData.filter(
    (c) =>
      (c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.status.toLowerCase().includes(search.toLowerCase())) &&
      c.type === "file"
  ).length;

  const peopleCount = contactsData.filter(
    (c) =>
      (c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.status.toLowerCase().includes(search.toLowerCase())) &&
      c.type === "person"
  ).length;

  // Filter contacts for display
  const filteredContacts = contactsData.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.status.toLowerCase().includes(search.toLowerCase());

    const matchesMenu =
      selectedMenu === "all" ||
      (selectedMenu === "files" && c.type === "file") ||
      (selectedMenu === "people" && c.type === "person");

    return matchesSearch && matchesMenu;
  });

  return (
    <div className="app">
      <div className={`chat-box ${search ? "expanded" : ""}`}>
        {/* Search Box */}
        <div className="search-container">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="search-icon"
            viewBox="0 0 24 24"
            width="18"
            height="18"
          >
            <circle
              cx="11"
              cy="11"
              r="7"
              stroke="#555"
              strokeWidth="2"
              fill="none"
            />
            <line
              x1="16.65"
              y1="16.65"
              x2="21"
              y2="21"
              stroke="#555"
              strokeWidth="2"
            />
          </svg>

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />

          {search && (
            <button className="clear-btn" onClick={() => setSearch("")}>
              Clear
            </button>
          )}
        </div>

        {/* Menu Bar */}
        {search && (
          <div className="menu-bar">
            <div
              className={`menu-item ${selectedMenu === "all" ? "active" : ""}`}
              onClick={() => setSelectedMenu("all")}
            >
              All
              <span className="menu-count">{allCount}</span>
            </div>

            <div
              className={`menu-item ${selectedMenu === "files" ? "active" : ""}`}
              onClick={() => setSelectedMenu("files")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="menu-icon"
                viewBox="0 0 24 24"
                width="18"
                height="18"
              >
                <rect
                  x="4"
                  y="4"
                  width="16"
                  height="20"
                  stroke="#444"
                  strokeWidth="2"
                  fill="none"
                />
                <line x1="4" y1="9" x2="20" y2="9" stroke="#444" strokeWidth="2" />
              </svg>
              Files
              <span className="menu-count">{filesCount}</span>
            </div>

            <div
              className={`menu-item ${selectedMenu === "people" ? "active" : ""}`}
              onClick={() => setSelectedMenu("people")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="menu-icon"
                viewBox="0 0 24 24"
                width="18"
                height="18"
              >
                <circle cx="8" cy="8" r="4" stroke="#444" strokeWidth="2" fill="none" />
                <circle cx="16" cy="8" r="4" stroke="#444" strokeWidth="2" fill="none" />
                <path d="M2 20c0-3 3-6 6-6" stroke="#444" strokeWidth="2" fill="none" />
                <path d="M14 14c3 0 6 3 6 6" stroke="#444" strokeWidth="2" fill="none" />
              </svg>
              People
              <span className="menu-count">{peopleCount}</span>
            </div>

            <div className="menu-spacer"></div>

            <div
              className={`menu-item ${selectedMenu === "settings" ? "active" : ""}`}
              onClick={() => setSelectedMenu("settings")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="menu-icon"
                viewBox="0 0 24 24"
                width="18"
                height="18"
              >
                <circle cx="12" cy="12" r="3" stroke="#444" strokeWidth="2" fill="none" />
                <path
                  d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V22a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H2a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h.09A1.65 1.65 0 0010 4.6V4a2 2 0 014 0v.09c0 .66.39 1.26 1 1.51.6.25 1.29.11 1.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06c-.44.53-.58 1.22-.33 1.82.25.61.85 1 1.51 1H22a2 2 0 010 4h-.09c-.66 0-1.26.39-1.51 1z"
                  stroke="#444"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        )}

        {/* Contact List or Settings Panel */}
        {search && selectedMenu !== "settings" && (
          <div className="contact-list">
            {filteredContacts.length > 0 ? (
              filteredContacts.map((c) => (
                <div key={c.id} className="contact-card">
                  <div className="contact-name">{c.name}</div>
                  <div className="contact-status">{c.status}</div>
                </div>
              ))
            ) : (
              <p className="no-contacts">No contacts found</p>
            )}
          </div>
        )}

        {search && selectedMenu === "settings" && (
          <div className="settings-panel">
            <p>Settings content goes here...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
