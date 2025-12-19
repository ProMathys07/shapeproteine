import { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Trash2, Plus, Upload } from 'lucide-react';

export default function Admin() {
    const { products, addProduct, removeProduct } = useContext(ShopContext);
    const [newProduct, setNewProduct] = useState({
        name: '', price: '', category: 'Whey', image: '', description: ''
    });

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewProduct({ ...newProduct, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newProduct.name || !newProduct.price) return;

        addProduct({
            ...newProduct,
            price: Number(newProduct.price),
            image: newProduct.image || 'https://via.placeholder.com/300' // Fallback
        });
        setNewProduct({ name: '', price: '', category: 'Whey', image: '', description: '' });
        alert("Product added!");
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-32">
            <h1 className="text-3xl font-black uppercase italic mb-8 dark:text-white">Admin Dashboard</h1>

            {/* ADD PRODUCT FORM */}
            <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-xl mb-12">
                <h2 className="text-xl font-bold mb-6 dark:text-white">Add New Product</h2>
                <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Name</label>
                        <input
                            type="text"
                            value={newProduct.name}
                            onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                            className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded dark:bg-black dark:text-white"
                            placeholder="e.g. Super Whey"
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 dark:text-gray-300">Price ($)</label>
                            <input
                                type="number"
                                value={newProduct.price}
                                onChange={e => setNewProduct({ ...newProduct, price: e.target.value })}
                                className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded dark:bg-black dark:text-white"
                                placeholder="29.99"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 dark:text-gray-300">Category</label>
                            <select
                                value={newProduct.category}
                                onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                                className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded dark:bg-black dark:text-white"
                            >
                                {['Whey', 'Vegan', 'Mass Gainer', 'Pre-Workout', 'Supplements', 'Casein', 'Amino Acids'].map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* IMAGE INPUT */}
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Image</label>
                        <div className="flex gap-4 items-center">
                            <input
                                type="text"
                                value={newProduct.image}
                                onChange={e => setNewProduct({ ...newProduct, image: e.target.value })}
                                className="flex-1 p-2 border border-gray-300 dark:border-gray-700 rounded dark:bg-black dark:text-white"
                                placeholder="Paste URL or upload file..."
                            />
                            <label className="cursor-pointer bg-black dark:bg-white dark:text-black text-white px-4 py-2 rounded flex items-center gap-2 hover:opacity-80">
                                <Upload size={16} />
                                Upload
                                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                            </label>
                        </div>
                        {newProduct.image && (
                            <img src={newProduct.image} alt="Preview" className="mt-4 w-24 h-24 object-cover rounded border border-gray-200" />
                        )}
                    </div>

                    <button type="submit" className="bg-red-600 text-white px-6 py-3 font-bold uppercase tracking-wider rounded w-full hover:bg-red-700 transition">
                        Add Product
                    </button>
                </form>
            </div>

            {/* PRODUCT LIST */}
            <div>
                <h2 className="text-xl font-bold mb-6 dark:text-white">Manage Products</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map(product => (
                        <div key={product.id} className="flex gap-4 border border-gray-200 dark:border-gray-800 p-4 rounded items-center bg-white dark:bg-gray-900">
                            <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded bg-gray-100" />
                            <div className="flex-1">
                                <p className="font-bold text-sm dark:text-white">{product.name}</p>
                                <p className="text-sm text-gray-500">${product.price}</p>
                            </div>
                            <button
                                onClick={() => { if (confirm('Delete this product?')) removeProduct(product.id) }}
                                className="text-red-500 hover:text-red-700 p-2"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
