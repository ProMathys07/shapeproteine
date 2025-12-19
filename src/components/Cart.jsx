import { X, Trash2, Plus, Minus } from 'lucide-react';
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

export default function Cart({ isOpen, onClose }) {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useContext(ShopContext);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="absolute inset-y-0 right-0 max-w-md w-full flex">
                <div className="h-full flex flex-col w-full bg-white shadow-xl animate-in slide-in-from-right duration-300">
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-6 border-b border-gray-100">
                        <h2 className="text-lg font-bold uppercase tracking-wider">Your Bag ({cartItems.length})</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Items */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-6">
                        {cartItems.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                <p className="text-gray-500">Your bag is empty.</p>
                                <button onClick={onClose} className="text-sm font-bold underline">Start Shopping</button>
                            </div>
                        ) : (
                            cartItems.map((item) => (
                                <div key={item.id} className="flex gap-4">
                                    <div className="w-24 h-24 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between">
                                                <h3 className="font-bold text-sm text-gray-900 line-clamp-1">{item.name}</h3>
                                                <p className="font-bold text-sm ml-2">${(item.price * item.quantity).toFixed(2)}</p>
                                            </div>
                                            <p className="text-sm text-gray-500 mt-1">{item.category}</p>
                                        </div>
                                        <div className="flex justify-between items-center mt-2">
                                            <div className="flex items-center border border-gray-200 rounded-lg">
                                                <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-gray-100">
                                                    <Minus className="w-4 h-4" />
                                                </button>
                                                <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-gray-100">
                                                    <Plus className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-gray-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {cartItems.length > 0 && (
                        <div className="border-t border-gray-100 p-6 space-y-4 bg-gray-50">
                            <div className="flex justify-between text-base font-medium text-gray-900">
                                <p>Subtotal</p>
                                <p>${cartTotal.toFixed(2)}</p>
                            </div>
                            <div className="flex justify-between text-sm text-gray-500">
                                <p>Shipping</p>
                                <p>Free</p>
                            </div>
                            <div className="pt-4 border-t border-gray-200">
                                <div className="flex justify-between text-lg font-bold">
                                    <p>Total</p>
                                    <p>${cartTotal.toFixed(2)}</p>
                                </div>
                            </div>
                            <button className="w-full bg-black text-white py-4 font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors rounded-full shadow-lg">
                                Checkout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
