import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <h1 className="header__brand">My Portfolio</h1>
        <nav className="header__nav">
          <a className="header__link" href="#home">Home</a>
          <a className="header__link" href="#info">Info</a>
          <a className="header__link" href="#coding">Coding</a>
          <a className="header__link" href="#contact">Contact</a>

        </nav>
      </div>
    </header>
  );
}

export default Header;


