import { createContext, useContext, useState, useEffect } from 'react';
import { orderAPI } from '../services/api';

const CartContext = createContext(null);

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (pizza) => {
        setCartItems((prev) => {
            const existingItem = prev.find(
                (item) => item.name === pizza.name && item.size === pizza.size
            );

            if (existingItem) {
                return prev.map((item) =>
                    item.name === pizza.name && item.size === pizza.size
                        ? { ...item, quantity: item.quantity + pizza.quantity }
                        : item
                );
            }

            return [...prev, { ...pizza, id: Date.now() }];
        });
    };

    const removeFromCart = (itemId) => {
        setCartItems((prev) => prev.filter((item) => item.id !== itemId));
    };

    const updateQuantity = (itemId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(itemId);
            return;
        }

        setCartItems((prev) =>
            prev.map((item) =>
                item.id === itemId ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getTotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const getTotalItems = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    const placeOrder = async () => {
        try {
            const orderPromises = cartItems.map((item) =>
                orderAPI.placeOrder({
                    quantity: item.quantity,
                    pizza_size: item.size.toUpperCase(),
                })
            );

            await Promise.all(orderPromises);
            clearCart();
            return { success: true };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.detail || 'Failed to place order',
            };
        }
    };

    const toggleCart = () => {
        setIsCartOpen((prev) => !prev);
    };

    const value = {
        cartItems,
        isCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotal,
        getTotalItems,
        placeOrder,
        toggleCart,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
