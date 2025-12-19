import { ShoppingBag, Heart, Menu, Sun, Moon } from 'lucide-react';
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

export default function Navbar({ setIsCartOpen, setIsMenuOpen }) {
    const { cartItems, favorites, darkMode, setDarkMode } = useContext(ShopContext);
    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className="fixed top-0 left-0 w-full bg-white dark:bg-black z-50 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-2xl font-black tracking-tighter uppercase italic dark:text-white">
                            PRO<span className="text-red-600">STORE</span>
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-sm font-medium hover:text-gray-600 dark:text-gray-300 dark:hover:text-white transition-colors">Shop</Link>
                        <Link to="/team" className="text-sm font-medium hover:text-gray-600 dark:text-gray-300 dark:hover:text-white transition-colors">Team</Link>
                        <Link to="/admin" className="text-sm font-medium hover:text-gray-600 dark:text-gray-300 dark:hover:text-white transition-colors">Admin</Link>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center space-x-6">
                        {/* Theme Toggle */}
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className="cursor-pointer focus:outline-none text-black dark:text-white"
                        >
                            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        {/* Favorites */}
                        <Link to="/favorites" className="relative group cursor-pointer text-black dark:text-white" title="Favorites">
                            <Heart className="w-6 h-6 hover:text-red-500 transition-colors" />
                            {favorites.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                                    {favorites.length}
                                </span>
                            )}
                        </Link>

                        {/* Cart */}
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative group cursor-pointer focus:outline-none text-black dark:text-white"
                            title="Cart"
                        >
                            <ShoppingBag className="w-6 h-6 hover:text-gray-600 dark:hover:text-gray-300 transition-colors" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-black dark:bg-white dark:text-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        <button
                            className="md:hidden focus:outline-none text-black dark:text-white"
                            onClick={() => setIsMenuOpen(true)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
