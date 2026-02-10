import React from 'react';
import './EventCard.css';

function EventCard({ event, onViewDetails }) {
  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <article className="event-card">
      <div className="event-image">{event.icon}</div>
      <div className="event-content">
        <span className="event-category">{event.category}</span>
        <h3 className="event-title">{event.title}</h3>
        <p className="event-location">📍 {event.location}</p>
        <p className="event-date">
          📅 {formatDate(event.date)} @ {event.time}
        </p>
        <div className="event-footer">
          <span className="event-price">₱{event.price.toLocaleString()}</span>
          <button className="btn-primary" onClick={onViewDetails}>
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

export default EventCard;
