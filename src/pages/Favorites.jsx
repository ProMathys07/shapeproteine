import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

export default function Favorites() {
    const { favorites } = useContext(ShopContext);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-32 min-h-[70vh]">
            <h1 className="text-3xl font-black uppercase italic mb-8 dark:text-white">Your Favorites</h1>

            {favorites.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {favorites.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <p className="text-gray-500 text-lg mb-4">No favorites yet.</p>
                    <Link to="/" className="text-black dark:text-white font-bold underline">Go Shopping</Link>
                </div>
            )}
        </div>
    );
}
