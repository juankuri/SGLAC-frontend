import React from "react";
import { TestTube } from "lucide-react";
import "../styles/header.css";

const Header = ({ user } = {}) => {
  const names = user?.names || "";
  const initials = names
    .split(" ")
    .map((n) => n[0] || "")
    .slice(0, 2)
    .join("")
    .toUpperCase();

    console.log("Header user:", user);

function capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="header-logo-icon">
            <TestTube className="header-icon" />
          </div>
          <div className="header-branding">
            <h1 className="header-title">LabForward</h1>
            <p className="header-subtitle">Sistema de Gestión de Laboratorio</p>
          </div>
        </div>
        <div className="header-right">
          <div className="header-user-info">
            <p className="header-user-name">{capitalizeFirstLetter(names)}</p>
            <p className="header-user-role">Laboratorista</p>
          </div>
          <div className="header-user-avatar">{initials}</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
