import { useState, useEffect } from 'react';
import { orderAPI } from '../services/api';
import Footer from '../components/Footer';
import './MyOrders.css';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await orderAPI.getUserOrders();
            setOrders(response.data);
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'PENDING':
                return 'warning';
            case 'IN-TRANSIT':
                return 'info';
            case 'DELIVERED':
                return 'success';
            default:
                return 'warning';
        }
    };

    return (
        <div className="my-orders-page">
            <div className="orders-header">
                <div className="container">
                    <h1 className="page-title slide-down">My Orders</h1>
                    <p className="page-description slide-down">
                        Track your pizza orders and view order history
                    </p>
                </div>
            </div>

            <section className="orders-content">
                <div className="container">
                    {loading ? (
                        <div className="loading-state">
                            <div className="skeleton skeleton-card"></div>
                            <div className="skeleton skeleton-card"></div>
                            <div className="skeleton skeleton-card"></div>
                        </div>
                    ) : error ? (
                        <div className="error-state">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            <h3>Error Loading Orders</h3>
                            <p>{error}</p>
                            <button className="btn btn-primary" onClick={fetchOrders}>
                                Try Again
                            </button>
                        </div>
                    ) : orders.length === 0 ? (
                        <div className="empty-state">
                            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <circle cx="9" cy="21" r="1" />
                                <circle cx="20" cy="21" r="1" />
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                            </svg>
                            <h3>No Orders Yet</h3>
                            <p>You haven't placed any orders yet. Start by browsing our menu!</p>
                            <a href="/menu" className="btn btn-primary">
                                Browse Menu
                            </a>
                        </div>
                    ) : (
                        <div className="orders-grid">
                            {orders.map((order, index) => (
                                <div
                                    key={order.id}
                                    className="order-card glass-card slide-up"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="order-header">
                                        <div className="order-id">
                                            <span className="order-label">Order #</span>
                                            <span className="order-number">{order.id}</span>
                                        </div>
                                        <span className={`badge badge-${getStatusColor(order.order_status)}`}>
                                            {order.order_status}
                                        </span>
                                    </div>

                                    <div className="order-details">
                                        <div className="order-detail-item">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <circle cx="12" cy="12" r="10" />
                                                <path d="M12 6v6l4 2" />
                                            </svg>
                                            <div>
                                                <span className="detail-label">Size</span>
                                                <span className="detail-value">{order.pizza_size}</span>
                                            </div>
                                        </div>

                                        <div className="order-detail-item">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <line x1="12" y1="1" x2="12" y2="23" />
                                                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                            </svg>
                                            <div>
                                                <span className="detail-label">Quantity</span>
                                                <span className="detail-value">{order.quantity}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="order-timeline">
                                        <div className={`timeline-step ${order.order_status === 'PENDING' || order.order_status === 'IN-TRANSIT' || order.order_status === 'DELIVERED' ? 'active' : ''}`}>
                                            <div className="timeline-dot"></div>
                                            <span>Pending</span>
                                        </div>
                                        <div className={`timeline-step ${order.order_status === 'IN-TRANSIT' || order.order_status === 'DELIVERED' ? 'active' : ''}`}>
                                            <div className="timeline-dot"></div>
                                            <span>In Transit</span>
                                        </div>
                                        <div className={`timeline-step ${order.order_status === 'DELIVERED' ? 'active' : ''}`}>
                                            <div className="timeline-dot"></div>
                                            <span>Delivered</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default MyOrders;
