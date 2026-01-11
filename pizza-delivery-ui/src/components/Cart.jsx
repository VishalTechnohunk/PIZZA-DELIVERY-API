import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './Cart.css';
import emptyCartImage from '../assets/images/empty-cart.png';

const Cart = () => {
    const { cartItems, isCartOpen, toggleCart, removeFromCart, updateQuantity, getTotal, placeOrder } = useCart();
    const navigate = useNavigate();

    const handlePlaceOrder = async () => {
        const result = await placeOrder();
        if (result.success) {
            toggleCart();
            navigate('/my-orders');
        } else {
            alert(result.error || 'Failed to place order');
        }
    };

    return (
        <>
            <div className={`cart-overlay ${isCartOpen ? 'active' : ''}`} onClick={toggleCart}></div>
            <div className={`cart-panel ${isCartOpen ? 'active' : ''}`}>
                <div className="cart-header">
                    <h2 className="cart-title">Your Cart</h2>
                    <button className="cart-close" onClick={toggleCart}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className="cart-content">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <img src={emptyCartImage} alt="Empty Cart" className="empty-cart-image" />
                            <h3>Your cart is empty</h3>
                            <p>Add some delicious pizzas to get started!</p>
                            <button className="btn btn-primary" onClick={toggleCart}>
                                Browse Menu
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="cart-items">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="cart-item">
                                        <img src={item.image} alt={item.name} className="cart-item-image" />
                                        <div className="cart-item-details">
                                            <h4 className="cart-item-name">{item.name}</h4>
                                            <p className="cart-item-size">{item.size}</p>
                                            <p className="cart-item-price">${item.price.toFixed(2)}</p>
                                        </div>
                                        <div className="cart-item-controls">
                                            <div className="cart-quantity-controls">
                                                <button
                                                    className="cart-quantity-btn"
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                >
                                                    −
                                                </button>
                                                <span className="cart-quantity">{item.quantity}</span>
                                                <button
                                                    className="cart-quantity-btn"
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <button
                                                className="cart-remove-btn"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <polyline points="3 6 5 6 21 6" />
                                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="cart-footer">
                                <div className="cart-total">
                                    <span className="total-label">Total:</span>
                                    <span className="total-value">${getTotal().toFixed(2)}</span>
                                </div>
                                <button className="btn btn-primary btn-block" onClick={handlePlaceOrder}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                    Place Order
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default Cart;
