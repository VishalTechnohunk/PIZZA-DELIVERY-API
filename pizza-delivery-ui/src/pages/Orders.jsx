import { useState, useEffect } from 'react';
import Map, { createCustomIcon } from '../components/Map';
import './Orders.css';

export default function Orders() {
    const [activeOrder, setActiveOrder] = useState(null);
    const [driverPosition, setDriverPosition] = useState([28.6239, 77.2190]);

    // Sample order data
    const orders = [
        {
            id: 'ORD-2024-001',
            status: 'delivering',
            items: ['Margherita Pizza (Large)', 'Pepperoni Pizza (Medium)'],
            total: 25.98,
            estimatedTime: '15 mins',
            restaurant: {
                name: 'Pizza Flow Downtown',
                position: [28.6139, 77.2090],
            },
            delivery: {
                address: '789 Customer Street, Apt 4B',
                position: [28.6339, 77.2290],
            },
            driver: {
                name: 'John Doe',
                phone: '+1 (555) 987-6543',
                vehicle: 'Honda Civic - ABC 123',
            },
        },
        {
            id: 'ORD-2024-002',
            status: 'delivered',
            items: ['BBQ Chicken Pizza (Large)'],
            total: 14.99,
            deliveredAt: '2024-01-09 18:30',
        },
        {
            id: 'ORD-2024-003',
            status: 'preparing',
            items: ['Veggie Supreme (Medium)', 'Garlic Bread'],
            total: 18.50,
            estimatedTime: '25 mins',
        },
    ];

    // Simulate driver movement for active order
    useEffect(() => {
        if (activeOrder?.status === 'delivering') {
            const interval = setInterval(() => {
                setDriverPosition(prev => {
                    const targetLat = activeOrder.delivery.position[0];
                    const targetLng = activeOrder.delivery.position[1];
                    const newLat = prev[0] + (targetLat - prev[0]) * 0.1;
                    const newLng = prev[1] + (targetLng - prev[1]) * 0.1;
                    return [newLat, newLng];
                });
            }, 2000);

            return () => clearInterval(interval);
        }
    }, [activeOrder]);

    const getStatusBadge = (status) => {
        const badges = {
            preparing: 'badge-warning',
            delivering: 'badge-info',
            delivered: 'badge-success',
        };
        return badges[status] || 'badge-info';
    };

    const getStatusText = (status) => {
        const texts = {
            preparing: 'Preparing',
            delivering: 'Out for Delivery',
            delivered: 'Delivered',
        };
        return texts[status] || status;
    };

    // Set first active order as default
    useEffect(() => {
        const firstActiveOrder = orders.find(o => o.status === 'delivering');
        if (firstActiveOrder) {
            setActiveOrder(firstActiveOrder);
            setDriverPosition([28.6239, 77.2190]); // Initial driver position
        }
    }, []);

    // Map markers and polyline for active order
    const getMapData = () => {
        if (!activeOrder || activeOrder.status !== 'delivering') return { markers: [], polyline: null };

        const markers = [
            {
                position: activeOrder.restaurant.position,
                icon: createCustomIcon('🍕', '#ff6b35'),
                popup: `<h3>${activeOrder.restaurant.name}</h3><p>Restaurant Location</p>`,
            },
            {
                position: driverPosition,
                icon: createCustomIcon('🚗', '#2196F3'),
                popup: `
          <h3>Driver: ${activeOrder.driver.name}</h3>
          <p>📞 ${activeOrder.driver.phone}</p>
          <p>🚗 ${activeOrder.driver.vehicle}</p>
        `,
            },
            {
                position: activeOrder.delivery.position,
                icon: createCustomIcon('🏠', '#4CAF50'),
                popup: `<h3>Delivery Address</h3><p>${activeOrder.delivery.address}</p>`,
            },
        ];

        const polyline = [
            activeOrder.restaurant.position,
            driverPosition,
            activeOrder.delivery.position,
        ];

        return { markers, polyline };
    };

    const { markers, polyline } = getMapData();

    return (
        <div className="orders-page">
            <div className="container">
                <div className="orders-header slide-down">
                    <h1>My Orders</h1>
                    <p>Track your pizza deliveries in real-time</p>
                </div>

                <div className="orders-content slide-up">
                    {/* Active Order Tracking */}
                    {activeOrder && activeOrder.status === 'delivering' && (
                        <div className="tracking-section">
                            <div className="map-info">
                                <h3>🚗 Live Tracking - Order {activeOrder.id}</h3>
                                <p>Your pizza is on the way! Estimated arrival: <strong>{activeOrder.estimatedTime}</strong></p>
                            </div>
                            <Map
                                center={driverPosition}
                                zoom={13}
                                markers={markers}
                                polyline={polyline}
                                height="450px"
                                autoBounds={true}
                            />
                        </div>
                    )}

                    {/* Orders List */}
                    <div className="orders-list">
                        <h2>Order History</h2>
                        <div className="orders-grid">
                            {orders.map(order => (
                                <div
                                    key={order.id}
                                    className={`order-card glass-card ${activeOrder?.id === order.id ? 'active' : ''}`}
                                    onClick={() => setActiveOrder(order)}
                                >
                                    <div className="order-header">
                                        <h3>Order {order.id}</h3>
                                        <span className={`badge ${getStatusBadge(order.status)}`}>
                                            {getStatusText(order.status)}
                                        </span>
                                    </div>

                                    <div className="order-items">
                                        {order.items.map((item, index) => (
                                            <p key={index}>• {item}</p>
                                        ))}
                                    </div>

                                    <div className="order-footer">
                                        <div className="order-total">
                                            <strong>Total:</strong> ${order.total.toFixed(2)}
                                        </div>
                                        {order.estimatedTime && (
                                            <div className="order-eta">
                                                <span className="icon">⏱️</span>
                                                {order.estimatedTime}
                                            </div>
                                        )}
                                        {order.deliveredAt && (
                                            <div className="order-delivered">
                                                <span className="icon">✅</span>
                                                {order.deliveredAt}
                                            </div>
                                        )}
                                    </div>

                                    {order.status === 'delivering' && (
                                        <button className="btn btn-primary btn-full">
                                            Track Order
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
