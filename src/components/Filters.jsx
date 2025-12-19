import { useState } from 'react';

export default function Filters({ categories, activeCategory, setActiveCategory, priceRange, setPriceRange, maxPrice }) {
    return (
        <div className="w-full md:w-64 pr-8 space-y-8 sticky top-24 h-fit hidden md:block">
            {/* Categories */}
            <div>
                <h3 className="font-bold text-lg mb-4">Categories</h3>
                <div className="flex flex-col space-y-2">
                    <button
                        onClick={() => setActiveCategory('All')}
                        className={`text-left text-sm hover:text-black transition-colors ${activeCategory === 'All' ? 'font-bold text-black' : 'text-gray-500'}`}
                    >
                        All Products
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`text-left text-sm hover:text-black transition-colors ${activeCategory === cat ? 'font-bold text-black' : 'text-gray-500'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Price Range */}
            <div>
                <h3 className="font-bold text-lg mb-4">Price</h3>
                <div className="space-y-4">
                    <input
                        type="range"
                        min="0"
                        max={maxPrice}
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>$0</span>
                        <span>${priceRange}</span>
                    </div>
                </div>
            </div>

            {/* Mobile Filter toggle could go here or be handled in App */}
        </div>
    );
}
