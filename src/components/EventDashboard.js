import React, { useState, useMemo } from 'react';
import EventCard from './EventCard';
import EventModal from './EventModal';
import './EventDashboard.css';

// Sample Events Data
const eventsData = [
  {
    id: 1,
    title: "Manila Jazz Night",
    category: "Music",
    location: "Cultural Center of the Philippines, Manila",
    date: "2026-03-15",
    time: "8:00 PM",
    price: 4500,
    icon: "🎵",
    description: "Experience the smooth vibes of live jazz with world-class Filipino and international musicians. An evening of pure musical excellence and entertainment."
  },
  {
    id: 2,
    title: "Tech Conference Philippines 2026",
    category: "Conference",
    location: "SMX Convention Center, Pasay City",
    date: "2026-04-10",
    time: "9:00 AM",
    price: 8000,
    icon: "💼",
    description: "Join industry leaders discussing the future of technology, AI, and innovation. Network with thousands of Philippine tech professionals and expand your opportunities."
  },
  {
    id: 3,
    title: "PBA Championship Basketball",
    category: "Sports",
    location: "Philippine Arena, Bulacan",
    date: "2026-03-20",
    time: "7:00 PM",
    price: 6500,
    icon: "⚽",
    description: "Watch the most anticipated PBA basketball match of the season. Premium seating and exclusive access included for an unforgettable experience."
  },
  {
    id: 4,
    title: "Filipino Musical Theater Festival",
    category: "Theater",
    location: "Maybank Performing Arts Theater, Manila",
    date: "2026-03-25",
    time: "7:30 PM",
    price: 5200,
    icon: "🎭",
    description: "Celebrate Filipino talent with spectacular musical theater performances. Experience world-class productions celebrating Philippine culture and artistry."
  },
  {
    id: 5,
    title: "Web Development Workshop",
    category: "Workshop",
    location: "Tech Hub BGC, Taguig City",
    date: "2026-04-05",
    time: "10:00 AM",
    price: 4000,
    icon: "🎓",
    description: "Learn modern web development techniques. Hands-on workshop with expert Filipino developers. Limited to 30 participants for maximum engagement."
  },
  {
    id: 6,
    title: "OPM Music Festival",
    category: "Music",
    location: "Rizal Park, Manila",
    date: "2026-05-01",
    time: "12:00 PM",
    price: 2500,
    icon: "🎸",
    description: "A full day celebration of Original Pilipino Music with 20+ OPM bands. Food vendors, art installations, and Filipino culture showcase."
  },
  {
    id: 7,
    title: "PBA All-Star Game",
    category: "Sports",
    location: "MOA Arena, Pasay City",
    date: "2026-04-15",
    time: "6:00 PM",
    price: 11000,
    icon: "🏀",
    description: "The most-watched PBA game of the season. Premium courtside seats available. See your favorite Philippine basketball stars in action."
  },
  {
    id: 8,
    title: "UX/UI Design Masterclass",
    category: "Workshop",
    location: "Design Studio, Makati City",
    date: "2026-04-20",
    time: "2:00 PM",
    price: 6500,
    icon: "🎨",
    description: "Master the latest design trends and tools. Led by award-winning designers from top Philippine tech companies. Interactive sessions included."
  }
];

function EventDashboard({ onAddToCart, cartItems, onRemoveFromCart }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Filter events based on search and category
  const filteredEvents = useMemo(() => {
    return eventsData.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = !selectedCategory || event.category === selectedCategory;

      let matchesPrice = !selectedPrice;
      if (selectedPrice === 'budget') matchesPrice = event.price < 5000;
      if (selectedPrice === 'mid') matchesPrice = event.price >= 5000 && event.price <= 8000;
      if (selectedPrice === 'premium') matchesPrice = event.price > 8000;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchTerm, selectedCategory, selectedPrice]);

  // Get unique categories from data
  const categories = [...new Set(eventsData.map(event => event.category))];

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedPrice('');
  };

  return (
    <main className="event-dashboard" id="events">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Discover Your Next Experience</h1>
          <p className="hero-subtitle">Book tickets to concerts, conferences, sports, and more</p>
          <input
            type="text"
            className="search-bar"
            placeholder="Search events by name, location, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      {/* Filters Section */}
      <section className="filters-section">
        <div className="container">
          <div className="filters">
            <select
              className="filter-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              className="filter-select"
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value)}
            >
              <option value="">All Prices</option>
              <option value="budget">Under ₱5,000</option>
              <option value="mid">₱5,000 - ₱8,000</option>
              <option value="premium">₱8,000+</option>
            </select>

            <button className="btn-secondary" onClick={handleResetFilters}>
              Reset Filters
            </button>
          </div>
        </div>
      </section>

      {/* Events Grid Section */}
      <section className="events-section">
        <div className="container">
          <h2 className="section-title">Featured Events</h2>
          
          {filteredEvents.length === 0 ? (
            <div className="no-events">
              <p>No events found. Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="events-grid">
              {filteredEvents.map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  onViewDetails={() => setSelectedEvent(event)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Event Modal */}
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onAddToCart={onAddToCart}
          cartItems={cartItems}
        />
      )}
    </main>
  );
}

export default EventDashboard;
