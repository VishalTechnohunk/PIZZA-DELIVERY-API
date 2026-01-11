import { useState } from 'react';
import Map, { createCustomIcon } from '../components/Map';
import './Locations.css';

export default function Locations() {
    const [selectedLocation, setSelectedLocation] = useState(null);

    // Sample restaurant locations
    const restaurants = [
        {
            id: 1,
            name: 'Pizza Flow Downtown',
            address: '123 Main Street, Downtown',
            phone: '+1 (555) 123-4567',
            hours: '10:00 AM - 11:00 PM',
            position: [28.6139, 77.2090],
        },
        {
            id: 2,
            name: 'Pizza Flow North',
            address: '456 Park Avenue, North District',
            phone: '+1 (555) 234-5678',
            hours: '11:00 AM - 12:00 AM',
            position: [28.6339, 77.2190],
        },
        {
            id: 3,
            name: 'Pizza Flow East',
            address: '789 Market Road, East Side',
            phone: '+1 (555) 345-6789',
            hours: '10:00 AM - 11:30 PM',
            position: [28.6239, 77.2390],
        },
        {
            id: 4,
            name: 'Pizza Flow West',
            address: '321 Sunset Boulevard, West End',
            phone: '+1 (555) 456-7890',
            hours: '9:00 AM - 10:00 PM',
            position: [28.6039, 77.1890],
        },
    ];

    const markers = restaurants.map(restaurant => ({
        position: restaurant.position,
        icon: createCustomIcon('🍕', '#ff6b35'),
        popup: `
      <div>
        <h3>${restaurant.name}</h3>
        <p><strong>📍</strong> ${restaurant.address}</p>
        <p><strong>📞</strong> ${restaurant.phone}</p>
        <p><strong>🕒</strong> ${restaurant.hours}</p>
        <button class="btn btn-primary" style="margin-top: 0.5rem; padding: 0.5rem 1rem; font-size: 0.85rem;">
          Get Directions
        </button>
      </div>
    `,
    }));

    return (
        <div className="locations-page">
            <div className="container">
                <div className="locations-header slide-down">
                    <h1>Find a Pizza Flow Near You</h1>
                    <p>Discover our locations and visit us for the best pizza experience!</p>
                </div>

                <div className="locations-content slide-up">
                    <div className="locations-map">
                        <Map
                            center={[28.6139, 77.2090]}
                            zoom={12}
                            markers={markers}
                            height="500px"
                            autoBounds={true}
                        />
                    </div>

                    <div className="locations-list">
                        <h2>All Locations</h2>
                        <div className="locations-grid">
                            {restaurants.map(restaurant => (
                                <div
                                    key={restaurant.id}
                                    className={`location-card glass-card ${selectedLocation === restaurant.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedLocation(restaurant.id)}
                                >
                                    <div className="location-icon">🍕</div>
                                    <div className="location-info">
                                        <h3>{restaurant.name}</h3>
                                        <p className="location-address">
                                            <span className="icon">📍</span>
                                            {restaurant.address}
                                        </p>
                                        <p className="location-phone">
                                            <span className="icon">📞</span>
                                            {restaurant.phone}
                                        </p>
                                        <p className="location-hours">
                                            <span className="icon">🕒</span>
                                            {restaurant.hours}
                                        </p>
                                        <button className="btn btn-primary btn-sm">
                                            Get Directions
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
