// components/Header.jsx
import "./Header.css";
import {
  Bell,
  Settings,
  Search,
  Sparkles,
} from "lucide-react";

export default function Header() {
  return (
    <header className="header">
        <div className="logo">
        <img src="./image/Logo.svg"></img>
      </div>
      <div className="header-search">
        <Search size={18} className="search-icon" />

        <input
          type="text"
          placeholder="Search anything"
        />

        <button className="ask-ai-btn">
          <Sparkles size={15} />
          Ask AI
        </button>
      </div>

      <div className="header-actions">
        <button className="icon-btn">
          <Bell size={18} />
        </button>

        <button className="icon-btn">
          <Settings size={18} />
        </button>

        <div className="profile-avatar">
          R
        </div>
      </div>
    </header>
  );
}