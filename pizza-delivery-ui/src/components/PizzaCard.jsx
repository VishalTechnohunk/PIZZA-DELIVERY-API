import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './PizzaCard.css';

const PizzaCard = ({ pizza }) => {
    const [selectedSize, setSelectedSize] = useState('MEDIUM');
    const [quantity, setQuantity] = useState(1);
    const [isAdding, setIsAdding] = useState(false);
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const sizes = [
        { value: 'SMALL', label: 'Small', price: 8.99 },
        { value: 'MEDIUM', label: 'Medium', price: 12.99 },
        { value: 'LARGE', label: 'Large', price: 16.99 },
        { value: 'EXTRA-LARGE', label: 'X-Large', price: 20.99 },
    ];

    const currentPrice = sizes.find(s => s.value === selectedSize)?.price || 12.99;

    const handleAddToCart = () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        setIsAdding(true);
        addToCart({
            name: pizza.name,
            size: selectedSize,
            quantity,
            price: currentPrice,
            image: pizza.image,
        });

        setTimeout(() => {
            setIsAdding(false);
            setQuantity(1);
        }, 600);
    };

    return (
        <div className="pizza-card glass-card">
            <div className="pizza-image-wrapper">
                <img src={pizza.image} alt={pizza.name} className="pizza-image" />
                <div className="pizza-overlay">
                    <span className="quick-view">Quick View</span>
                </div>
            </div>

            <div className="pizza-info">
                <h3 className="pizza-name">{pizza.name}</h3>
                <p className="pizza-description">{pizza.description}</p>

                <div className="size-selector">
                    <label className="size-label">Size:</label>
                    <div className="size-options">
                        {sizes.map((size) => (
                            <button
                                key={size.value}
                                className={`size-btn ${selectedSize === size.value ? 'active' : ''}`}
                                onClick={() => setSelectedSize(size.value)}
                            >
                                {size.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="quantity-selector">
                    <label className="quantity-label">Quantity:</label>
                    <div className="quantity-controls">
                        <button
                            className="quantity-btn"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        >
                            −
                        </button>
                        <span className="quantity-value">{quantity}</span>
                        <button
                            className="quantity-btn"
                            onClick={() => setQuantity(Math.min(10, quantity + 1))}
                        >
                            +
                        </button>
                    </div>
                </div>

                <div className="pizza-footer">
                    <div className="price">
                        <span className="price-label">Price:</span>
                        <span className="price-value">${(currentPrice * quantity).toFixed(2)}</span>
                    </div>
                    <button
                        className={`btn btn-primary add-to-cart-btn ${isAdding ? 'adding' : ''}`}
                        onClick={handleAddToCart}
                        disabled={isAdding}
                    >
                        {isAdding ? (
                            <>
                                <svg className="spinner" width="20" height="20" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.25" />
                                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                                </svg>
                                Adding...
                            </>
                        ) : (
                            <>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="9" cy="21" r="1" />
                                    <circle cx="20" cy="21" r="1" />
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                </svg>
                                Add to Cart
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PizzaCard;
