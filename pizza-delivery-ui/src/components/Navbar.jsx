import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';
import logo from '../assets/images/logo.png';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user, logout, isAuthenticated } = useAuth();
    const { getTotalItems, toggleCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="navbar-brand">
                        <img src={logo} alt="Pizza Flow" className="navbar-logo" />
                        <span className="navbar-title">Pizza Flow</span>
                    </Link>

                    <div className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
                        <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                            Home
                        </Link>
                        <Link to="/menu" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                            Menu
                        </Link>
                        <Link to="/locations" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                            Locations
                        </Link>
                        <Link to="/orders" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                            Track Order
                        </Link>
                        {isAuthenticated && (
                            <Link to="/my-orders" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                                My Orders
                            </Link>
                        )}
                    </div>

                    <div className="navbar-actions">
                        {isAuthenticated ? (
                            <>
                                <button className="cart-btn" onClick={toggleCart}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="9" cy="21" r="1" />
                                        <circle cx="20" cy="21" r="1" />
                                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                    </svg>
                                    {getTotalItems() > 0 && (
                                        <span className="cart-badge">{getTotalItems()}</span>
                                    )}
                                </button>
                                <div className="user-menu">
                                    <span className="user-name">{user?.username}</span>
                                    <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-ghost btn-sm">
                                    Login
                                </Link>
                                <Link to="/signup" className="btn btn-primary btn-sm">
                                    Sign Up
                                </Link>
                            </>
                        )}

                        <button
                            className="mobile-menu-btn"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
