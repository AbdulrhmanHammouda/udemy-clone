import React from "react";

export default function Header() {
  return (
    <header className="ud-header">
      <div className="ud-container ud-header-inner">
        <div className="brand">udemy</div>

        <div className="search">
          <input placeholder="Search for anything" />
        </div>

        <nav className="nav">
          <button className="link">Log in</button>
          <button className="cta">Sign up</button>
        </nav>
      </div>
    </header>
  );
}
