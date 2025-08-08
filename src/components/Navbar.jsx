import React from 'react';
import './Navbar.css'; // We'll create this file next for styling

const Navbar = () => {
  return (
    <nav className="navbar">
      <a href="/" className="nav-logo">CHETAN SHARMA</a>
      <ul className="nav-menu">
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;