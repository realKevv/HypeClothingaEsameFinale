import React, { useState, useEffect } from 'react'
import logo from '/assets/LogoNavbar.png'
import { FaShoppingCart, FaSearch, FaGem, FaBars, FaTimes } from 'react-icons/fa'
import { CgProfile } from "react-icons/cg";
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const [searchOpen, setSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [navSearch, setNavSearch] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
    const { cartCount } = useCart();

    const isHomePage = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearchSubmit = (e) => {
        if (e.key === 'Enter') {
            if (navSearch.trim()) {
                navigate(`/?q=${navSearch}`);
                setSearchOpen(false);
                setNavSearch("");
            }
        }
    };

    const isTransparent = isHomePage && !isScrolled;

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-raleway ${isTransparent
            ? 'bg-transparent py-4'
            : 'bg-white shadow-md py-2'
            }`}>
            <div className="max-w-[1800px] mx-auto px-6">
                <div className="flex justify-between items-center h-[60px]">
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setMenuOpen(!menuOpen)} className={`${isTransparent ? 'text-white' : 'text-gray-600'} focus:outline-none`}>
                            {menuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
                        </button>
                    </div>

                    <div className="flex items-center h-full">
                        <Link to="/">
                            <img
                                src={logo}
                                alt="Logo"
                                className={`h-8 w-auto transition-all duration-300 ${isTransparent ? 'brightness-0 invert' : ''}`}
                            />
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8 pl-5" >
                        {[
                            { name: 'SNEAKERS', path: '/sneakers' },
                            { name: 'ABBIGLIAMENTO', path: '/abbigliamento' },
                            { name: 'ACCESSORI', path: '/accessori' },
                            { name: 'DESIGN', path: '/design' },
                            { name: 'BRANDS', path: '/brands' },
                            { name: 'VINTAGE', path: '/vintage' },
                            { name: 'MAGAZINE', path: '/magazine' }
                        ].map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    `text-sm font-bold tracking-widest transition-colors ${isTransparent
                                        ? 'text-white hover:text-red-400'
                                        : 'text-black hover:text-red-600'
                                    } ${isActive && !isTransparent ? 'border-b-2 border-red-600 pb-1' : ''}`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    <div className={`flex-1 max-w-md mx-4 ${searchOpen ? 'block' : 'hidden'}`}>
                        <input
                            type="text"
                            placeholder="Cerca brand o modello..."
                            value={navSearch}
                            onChange={(e) => setNavSearch(e.target.value)}
                            onKeyDown={handleSearchSubmit}
                            className={`w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 ${isTransparent ? 'bg-white/20 border-white/30 text-white placeholder-white/70' : 'bg-gray-100 border-transparent text-black'
                                }`}
                        />
                    </div>

                    <div className={`flex items-center space-x-6 ${isTransparent ? 'text-white' : 'text-gray-600'}`}>
                        <FaSearch
                            className="w-5 h-5 cursor-pointer hover:text-red-500 transition-colors"
                            onClick={() => setSearchOpen(!searchOpen)}
                        />
                        <CgProfile className="w-6 h-6 cursor-pointer hover:text-red-500 transition-colors hidden md:block" />
                        <FaGem className="w-5 h-5 cursor-pointer hover:text-red-500 transition-colors hidden md:block" />

                        <Link to="/carrello" className="relative">
                            <FaShoppingCart className="w-5 h-5 cursor-pointer hover:text-red-500 transition-colors" />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                {menuOpen && (
                    <div className={`md:hidden absolute top-full left-0 right-0 border-t py-4 animate-slide-in-right ${isTransparent ? 'bg-black/90 text-white' : 'bg-white text-black shadow-lg'
                        }`}>
                        <Link to="/abbigliamento" className="block px-8 py-3 hover:bg-red-600/10" onClick={() => setMenuOpen(false)}>Abbigliamento</Link>
                        <Link to="/profile" className="block px-8 py-3 hover:bg-red-600/10" onClick={() => setMenuOpen(false)}>Profilo</Link>
                        <Link to="/wishlist" className="block px-8 py-3 hover:bg-red-600/10" onClick={() => setMenuOpen(false)}>Wishlist</Link>
                    </div>
                )}
            </div>
        </nav>
    )
}

export default Navbar
