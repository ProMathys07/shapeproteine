import { createContext, useState, useEffect } from 'react';
import { products as initialProducts } from '../data/products';

export const ShopContext = createContext(null);

export const ShopProvider = ({ children }) => {
    // PRODUCTS STATE
    const [products, setProducts] = useState(() => {
        try {
            const saved = localStorage.getItem('products');
            return saved ? JSON.parse(saved) : initialProducts;
        } catch (e) {
            return initialProducts;
        }
    });

    // CART STATE
    const [cartItems, setCartItems] = useState(() => {
        try {
            const saved = localStorage.getItem('cart');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            return [];
        }
    });

    // FAVORITES STATE
    const [favorites, setFavorites] = useState(() => {
        try {
            const saved = localStorage.getItem('favorites');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            return [];
        }
    });

    // DARK MODE STATE
    const [darkMode, setDarkMode] = useState(() => {
        try {
            const saved = localStorage.getItem('darkMode');
            return saved ? JSON.parse(saved) : false;
        } catch (e) {
            return false;
        }
    });

    // PERSISTANCE EFFECTS
    useEffect(() => { localStorage.setItem('products', JSON.stringify(products)); }, [products]);
    useEffect(() => { localStorage.setItem('cart', JSON.stringify(cartItems)); }, [cartItems]);
    useEffect(() => { localStorage.setItem('favorites', JSON.stringify(favorites)); }, [favorites]);

    useEffect(() => {
        localStorage.setItem('darkMode', JSON.stringify(darkMode));
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);


    // ACTIONS
    const addProduct = (newProduct) => {
        setProducts(prev => [...prev, { ...newProduct, id: Date.now() }]);
    };

    const removeProduct = (productId) => {
        setProducts(prev => prev.filter(p => p.id !== productId));
        // Also remove from cart/favorites if needed, but simplistic approach is fine
    };

    const addToCart = (product) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCartItems((prev) => prev.filter((item) => item.id !== productId));
    };

    const updateQuantity = (productId, amount) => {
        setCartItems((prev) =>
            prev.map(item => {
                if (item.id === productId) {
                    return { ...item, quantity: Math.max(0, item.quantity + amount) }
                }
                return item;
            }).filter(item => item.quantity > 0)
        );
    };

    const toggleFavorite = (product) => {
        setFavorites((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.filter((item) => item.id !== product.id);
            }
            return [...prev, product];
        });
    };

    const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <ShopContext.Provider
            value={{
                products,
                addProduct,
                removeProduct,
                cartItems,
                favorites,
                addToCart,
                removeFromCart,
                updateQuantity,
                toggleFavorite,
                cartTotal,
                darkMode,
                setDarkMode
            }}
        >
            {children}
        </ShopContext.Provider>
    );
};
