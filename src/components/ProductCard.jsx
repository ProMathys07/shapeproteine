import { ShoppingBag, Heart } from 'lucide-react';
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

export default function ProductCard({ product }) {
    const { addToCart, toggleFavorite, favorites } = useContext(ShopContext);
    const isFavorite = favorites.some(fav => fav.id === product.id);

    return (
        <div className="group relative">
            <div className="aspect-square w-full bg-gray-100 mb-4 overflow-hidden relative">
                <img
                    src={product.image || 'https://images.unsplash.com/photo-1579722822453-b785b2e2d937?auto=format&fit=crop&q=80'}
                    alt={product.name}
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x400?text=No+Image'; }}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Favorite Button */}
                <button
                    onClick={() => toggleFavorite(product)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:scale-110 active:scale-95 z-20"
                >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-black'}`} />
                </button>

                {/* Quick Add Button showing on hover */}
                <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-4 right-4 p-3 bg-black text-white rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-gray-800 z-20"
                >
                    <ShoppingBag className="w-5 h-5" />
                </button>
            </div>

            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-sm font-bold text-gray-900 line-clamp-1">{product.name}</h3>
                    <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                </div>
                <p className="text-sm font-medium text-gray-900">${product.price}</p>
            </div>
        </div>
    );
}
