import React, { useState, useEffect } from 'react';
import EventDashboard from './components/EventDashboard';
import Navbar from './components/Navbar';
import Login from './components/Login';
import './App.css';

function App() {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('eventCart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('eventCart', JSON.stringify(cart));
    } catch (e) {
      // ignore storage errors
    }
  }, [cart]);

  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('eventUser');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) localStorage.setItem('eventUser', JSON.stringify(user));
      else localStorage.removeItem('eventUser');
    } catch (e) {
      // ignore
    }
  }, [user]);

  const addToCart = (event, quantity) => {
    const existingItem = cart.find(item => item.id === event.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === event.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...event, quantity }]);
    }
  };

  const removeFromCart =