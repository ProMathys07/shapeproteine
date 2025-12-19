import { useState, useMemo, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import Hero from '../components/Hero';
import Filters from '../components/Filters';
import ProductCard from '../components/ProductCard';

export default function Home() {
    const { products } = useContext(ShopContext);
    const [activeCategory, setActiveCategory] = useState('All');
    const [priceRange, setPriceRange] = useState(100);

    const categories = ['Whey', 'Vegan', 'Mass Gainer', 'Pre-Workout', 'Supplements', 'Casein', 'Amino Acids'];
    const maxPrice = 100;

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
            const matchesPrice = product.price <= priceRange;
            return matchesCategory && matchesPrice;
        });
    }, [products, activeCategory, priceRange]);

    return (
        <main>
            <Hero />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar Filter - Desktop */}
                    <Filters
                        categories={categories}
                        activeCategory={activeCategory}
                        setActiveCategory={setActiveCategory}
                        priceRange={priceRange}
                        setPriceRange={setPriceRange}
                        maxPrice={maxPrice}
                    />

                    {/* Product Grid */}
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold uppercase italic dark:text-white">{activeCategory} Products <span className="text-gray-400 text-sm not-italic font-normal normal-case ml-2">({filteredProducts.length})</span></h2>
                        </div>

                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="py-20 text-center">
                                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                                <button
                                    onClick={() => { setActiveCategory('All'); setPriceRange(100); }}
                                    className="mt-4 text-black dark:text-white underline font-medium"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
