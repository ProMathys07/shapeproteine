import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import { ShopProvider } from './context/ShopContext';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import Team from './pages/Team';
import Admin from './pages/Admin';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <ShopProvider>
      <Router>
        <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100 font-sans selection:bg-black selection:text-white">
          <Navbar setIsCartOpen={setIsCartOpen} setIsMenuOpen={setIsMenuOpen} />
          <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/team" element={<Team />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>

          {/* Footer */}
          <footer className="bg-black text-white py-12 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 flex flex-col items-center md:flex-row justify-between gap-6">
              <div className="flex flex-col items-center md:items-start">
                <p className="font-bold uppercase italic text-2xl mb-2">PRO<span className="text-red-600">STORE</span></p>
                <p className="text-gray-400 text-sm">Fuel your ambition.</p>
              </div>

              <div className="flex gap-8 text-sm text-gray-400 uppercase tracking-widest">
                <Link to="/team" className="hover:text-white transition-colors">Team</Link>
                <Link to="/admin" className="hover:text-white transition-colors">Admin</Link>
              </div>

              <p className="text-gray-400 text-sm">© 2025 ProStore Inc.</p>
            </div>
          </footer>
        </div>
      </Router>
    </ShopProvider>
  );
}

export default App;
