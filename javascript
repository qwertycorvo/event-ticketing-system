// Sample Events Database
const events = [
    {
        id: 1,
        title: "Manila Jazz Night",
        category: "Music",
        location: "Cultural Center of the Philippines, Manila",
        date: "2026-03-15",
        time: "8:00 PM",
        price: 4500,
        icon: "🎵",
        description: "Experience the smooth vibes of live jazz with world-class Filipino and international musicians. An evening of pure musical excellence."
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
        description: "Join industry leaders discussing the future of technology, AI, and innovation. Network with thousands of Philippine tech professionals."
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
        description: "Watch the most anticipated PBA basketball match of the season. Premium seating and exclusive access included."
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
        description: "Celebrate Filipino talent with spectacular musical theater performances. Experience world-class productions celebrating Philippine culture."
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
        description: "Learn modern web development techniques. Hands-on workshop with expert Filipino developers. Limited to 30 participants."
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
        description: "The most-watched PBA game of the season. Premium courtside seats available. See your favorite Philippine basketball stars."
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
        description: "Master the latest design trends and tools. Led by award-winning designers from top Philippine tech companies."
    }
];

// Cart System
let cart = [];

// DOM Elements
const eventsGrid = document.getElementById('eventsGrid');
const cartBtn = document.getElementById('cartBtn');
const eventModal = document.getElementById('eventModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');
const bookingsList = document.getElementById('bookingsList');
const totalItems = document.getElementById('totalItems');
const totalPrice = document.getElementById('totalPrice');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const clearCartBtn = document.getElementById('clearCartBtn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadEvents(events);
    loadCartFromLocalStorage();
    updateCartDisplay();
});

// Display Events
function loadEvents(eventsToDisplay) {
    eventsGrid.innerHTML = '';
    
    if (eventsToDisplay.length === 0) {
        eventsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #64748b; padding: 2rem;">No events found. Try adjusting your filters.</p>';
        return;
    }

    eventsToDisplay.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';
        eventCard.innerHTML = `
            <div class="event-image">${event.icon}</div>
            <div class="event-content">
                <span class="event-category">${event.category}</span>
                <h3 class="event-title">${event.title}</h3>
                <p class="event-location">📍 ${event.location}</p>
                <p class="event-date">📅 ${formatDate(event.date)} @ ${event.time}</p>
                <div class="event-footer">
                    <span class="event-price">₱${event.price.toLocaleString()}</span>
                    <button class="btn-primary" onclick="openEventModal(${event.id})">View Details</button>
                </div>
            </div>
        `;
        eventsGrid.appendChild(eventCard);
    });
}

// Format Date
function formatDate(dateString) {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Open Event Modal
function openEventModal(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    const quantity = cart.find(item => item.id === eventId)?.quantity || 1;

    modalBody.innerHTML = `
        <div class="modal-image">${event.icon}</div>
        <h2 class="modal-title">${event.title}</h2>
        <div class="modal-info">
            <span>📍 ${event.location}</span>
            <span>📅 ${formatDate(event.date)}</span>
            <span>⏰ ${event.time}</span>
        </div>
        <div class="modal-description">${event.description}</div>
        <div class="modal-price">₱${event.price.toLocaleString()}</div>
        
        <div class="quantity-selector">
            <label>Quantity:</label>
            <button class="quantity-btn" onclick="changeQuantity(${eventId}, -1)">−</button>
            <input type="number" class="quantity-input" id="quantityInput" value="${quantity}" min="1" max="10" onchange="updateQuantity(${eventId})">
            <button class="quantity-btn" onclick="changeQuantity(${eventId}, 1)">+</button>
        </div>
        
        <div class="modal-footer">
            <button class="btn-secondary" onclick="closeModal()">Close</button>
            <button class="btn-primary" onclick="addToCart(${eventId})">Add to Cart</button>
        </div>
    `;

    eventModal.style.display = 'block';
}

// Close Modal
function closeModal() {
    eventModal.style.display = 'none';
}

// Add to Cart
function addToCart(eventId) {
    const event = events.find(e => e.id === eventId);
    const quantityInput = document.getElementById('quantityInput');
    const quantity = parseInt(quantityInput?.value) || 1;

    const existingItem = cart.find(item => item.id === eventId);

    if (existingItem) {
        existingItem.quantity = quantity;
    } else {
        cart.push({
            ...event,
            quantity: quantity
        });
    }

    saveCartToLocalStorage();
    updateCartDisplay();
    closeModal();
    
    // Show confirmation
    showNotification(`${event.title} added to cart!`);
}

// Change Quantity
function changeQuantity(eventId, amount) {
    const input = document.getElementById('quantityInput');
    let newValue = parseInt(input.value) + amount;
    if (newValue >= 1 && newValue <= 10) {
        input.value = newValue;
    }
}

// Update Quantity
function updateQuantity(eventId) {
    const input = document.getElementById('quantityInput');
    const quantity = parseInt(input.value);
    if (quantity >= 1 && quantity <= 10) {
        const item = cart.find(item => item.id === eventId);
        if (item) {
            item.quantity = quantity;
            saveCartToLocalStorage();
        }
    }
}

// Update Cart Display
function updateCartDisplay() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = cartCount;

    const totalP = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalItems.textContent = cartCount;
    totalPrice.textContent = `₱${totalP.toLocaleString()}`;

    // Update Bookings List
    if (cart.length === 0) {
        bookingsList.innerHTML = '<p class="empty-message">No bookings yet. Start booking events!</p>';
        return;
    }

    bookingsList.innerHTML = '';
    cart.forEach(item => {
        const bookingItem = document.createElement('div');
        bookingItem.className = 'booking-item';
        bookingItem.innerHTML = `
            <div class="booking-details">
                <h4>${item.title}</h4>
                <p>📅 ${formatDate(item.date)} | 📍 ${item.location}</p>
                <p>Quantity: <strong>${item.quantity}</strong> | Price: <strong>₱${(item.price * item.quantity).toLocaleString()}</strong></p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        bookingsList.appendChild(bookingItem);
    });
}

// Remove from Cart
function removeFromCart(eventId) {
    cart = cart.filter(item => item.id !== eventId);
    saveCartToLocalStorage();
    updateCartDisplay();
    showNotification('Item removed from cart');
}

// Clear Cart
clearCartBtn.addEventListener('click', () => {
    if (cart.length > 0 && confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCartToLocalStorage();
        updateCartDisplay();
        showNotification('Cart cleared');
    }
});

// Checkout
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const message = `Proceeding to checkout.\nTotal: ₱${total.toLocaleString()}\n\nConfirm to complete the purchase.`;
    
    if (confirm(message)) {
        showNotification('🎉 Booking successful! Confirmation sent to your email.');
        cart = [];
        saveCartToLocalStorage();
        updateCartDisplay();
    }
});

// Filter Events
function filterEvents() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedPrice = priceFilter.value;

    let filtered = events.filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(searchTerm) ||
                            event.location.toLowerCase().includes(searchTerm) ||
                            event.category.toLowerCase().includes(searchTerm);

        const matchesCategory = !selectedCategory || event.category === selectedCategory;

        let matchesPrice = !selectedPrice;
        if (selectedPrice === 'budget') matchesPrice = event.price < 50;
        if (selectedPrice === 'mid') matchesPrice = event.price >= 50 && event.price <= 150;
        if (selectedPrice === 'premium') matchesPrice = event.price > 150;

        return matchesSearch && matchesCategory && matchesPrice;
    });

    loadEvents(filtered);
}

// Event Listeners for Filters
searchInput.addEventListener('input', filterEvents);
categoryFilter.addEventListener('change', filterEvents);
priceFilter.addEventListener('change', filterEvents);

// Reset Filters
resetFiltersBtn.addEventListener('click', () => {
    searchInput.value = '';
    categoryFilter.value = '';
    priceFilter.value = '';
    loadEvents(events);
});

// Modal Close Button
closeBtn.addEventListener('click', closeModal);

window.addEventListener('click', (event) => {
    if (event.target == eventModal) {
        closeModal();
    }
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Local Storage Functions
function saveCartToLocalStorage() {
    localStorage.setItem('eventCart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const saved = localStorage.getItem('eventCart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#ef4444' : '#10b981'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add slide animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Contact Form
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('✉️ Your message has been sent! We\'ll get back to you soon.');
    e.target.reset();
});
