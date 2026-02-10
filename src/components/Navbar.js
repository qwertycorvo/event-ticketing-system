import React from 'react';
import './Navbar.css';

function Navbar({ cartCount, cartTotal, onClearCart, onShowLogin, user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <span className="logo-icon">🎫</span>
          <span className="logo-text">EventHub</span>
        </div>
        
        <ul className="nav-links">
          <li><a href="#home" className="nav-link">Home</a></li>
          <li><a href="#events" className="nav-link">Events</a></li>
          <li><a href="#bookings" className="nav-link">Bookings</a></li>
        </ul>

        <div style={{display: 'flex', gap: '0.5rem', alignItems: 'center'}}>
          {user ? (
            <div className="user-info">
              <span className="user-name">Hello, {user.name}</span>
              <button classNam