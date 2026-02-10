import React, { useState } from 'react';
import './EventModal.css';

function EventModal({ event, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    onAddToCart(event, quantity);
    onClose();
  };

  const handleQuantityChange = (value) => {
    const numValue = parseInt(value);
    if (numValue >= 1 && numValue <= 10) {
      setQuantity(numValue);
    }
  };

  const changeQuantity = (amount) => {
    const newQuantity = quantity + amount;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        
        <div className="modal-image">{event.icon}</div>
        
        <div className="modal-body">
          <h2 className="modal-title">{event.title}</h2>
          
          <div className="modal-info">
            <span>📍 {event.location}</span>
            <span>📅 {formatDate(event.date)}</span>
            <span>⏰ {event.time}</span>
          </div>

          <p className="modal-description">{event.description}</p>

          <div className="modal-price">₱{event.price.toLocaleString()}</div>

          <div className="quantity-selector">
            <label htmlFor="quantity">Quantity:</label>
            <div className="quantity-controls">
              <button 
                className="quantity-btn" 
                onClick={() => changeQuantity(-1)}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <input
                id="quantity"
                type="number"
                className="quantity-input"
                value={quantity}
                onChange={(e) => handleQuantityChange(e.target.value)}
                min="1"
                max="10"
              />
              <button 
                className="quantity-btn" 
                onClick={() => changeQuantity(1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <div className="total-price">
            Total: <strong>₱{(event.price * quantity).toLocaleString()}</strong>
          </div>

          <div className="modal-footer">
            <button className="btn-secondary" onClick={onClose}>
              Close
            </button>
            <button className="btn-primary" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventModal;
