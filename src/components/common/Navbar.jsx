import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Heart, GitCompare, User, Menu, X, Home, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useCompare } from '../../context/CompareContext';
import { properties } from '../../data/properties';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [navSearchTerm, setNavSearchTerm] = useState('');
  const { user, logout, isAuthenticated } = useAuth();
  const { favorites, toggleFavorite } = useFavorites();
  const { compareList, removeFromCompare } = useCompare();
  const navigate = useNavigate();

  // Get full property objects for the lists
  const comparedProperties = properties.filter(p => compareList.includes(p.id));
  const favoriteProperties = properties.filter(p => favorites.includes(p.id));

  const handleNavSearch = (e) => {
    e.preventDefault();
    if (navSearchTerm.trim()) {
      navigate(`/search?q=${navSearchTerm}`);
      setIsSearchOpen(false);
      setNavSearchTerm('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Buy', path: '/properties?purpose=buy' },
    { name: 'Rent', path: '/properties?purpose=rent' },
    { name: 'Agents', path: '/agents' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md fixed w-full z-50 top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-primary-600 p-1.5 rounded-lg">
                <Home className="text-white h-6 w-6" />
              </div>
              <span className="text-2xl font-bold text-gray-900">EstateHub</span>
            </Link>
            <div className="hidden md:ml-8 md:flex md:space-x-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive ? 'text-primary-600' : 'text-gray-600 hover:text-primary-500'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="text-gray-600 hover:text-primary-500 p-2"
              >
                <Search size={20} />
              </button>

              {isSearchOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 p-2 z-[60]">
                  <form onSubmit={handleNavSearch} className="relative">
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input
                      autoFocus
                      type="text"
                      placeholder="Search properties..."
                      value={navSearchTerm}
                      onChange={(e) => setNavSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary-500"
                    />
                  </form>
                </div>
              )}
            </div>
            <div className="relative">
              <button
                onClick={() => setIsFavoritesOpen(!isFavoritesOpen)}
                className="text-gray-600 hover:text-primary-500 p-2 relative"
              >
                <Heart size={20} />
                {favorites.length > 0 && (
                  <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>

              {isFavoritesOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-4 z-[60]">
                  <div className="px-4 mb-4 flex justify-between items-center">
                    <h3 className="font-bold text-gray-900">Favorites</h3>
                    <span className="text-xs text-gray-400">{favorites.length} Items</span>
                  </div>

                  {favoriteProperties.length > 0 ? (
                    <>
                      <div className="max-h-64 overflow-y-auto px-2">
                        {favoriteProperties.map(p => (
                          <div key={p.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg group">
                            <img src={p.images[0]} className="w-12 h-12 rounded object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-gray-900 truncate">{p.title}</p>
                              <p className="text-xs text-primary-600 font-bold">${p.price.toLocaleString()}</p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite(p.id);
                              }}
                              className="text-gray-300 hover:text-red-500 transition-colors"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="px-4 mt-4">
                        <Link
                          to="/favorites"
                          onClick={() => setIsFavoritesOpen(false)}
                          className="block w-full text-center border border-primary-600 text-primary-600 py-2 rounded-lg text-sm font-bold hover:bg-primary-50 transition-colors"
                        >
                          View All Favorites
                        </Link>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-6 px-4">
                      <p className="text-sm text-gray-500">No favorite properties yet.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="relative">
              <button
                onClick={() => setIsCompareOpen(!isCompareOpen)}
                className="text-gray-600 hover:text-primary-500 p-2 relative"
              >
                <GitCompare size={20} />
                {compareList.length > 0 && (
                  <span className="absolute top-1 right-1 bg-blue-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                    {compareList.length}
                  </span>
                )}
              </button>

              {isCompareOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-4 z-[60]">
                  <div className="px-4 mb-4 flex justify-between items-center">
                    <h3 className="font-bold text-gray-900">Compare Properties</h3>
                    <span className="text-xs text-gray-400">{compareList.length}/4</span>
                  </div>

                  {comparedProperties.length > 0 ? (
                    <>
                      <div className="max-h-64 overflow-y-auto px-2">
                        {comparedProperties.map(p => (
                          <div key={p.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg group">
                            <img src={p.images[0]} className="w-12 h-12 rounded object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-gray-900 truncate">{p.title}</p>
                              <p className="text-xs text-primary-600 font-bold">${p.price.toLocaleString()}</p>
                            </div>
                            <button
                              onClick={() => removeFromCompare(p.id)}
                              className="text-gray-300 hover:text-red-500 transition-colors"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="px-4 mt-4">
                        <Link
                          to="/compare"
                          onClick={() => setIsCompareOpen(false)}
                          className="block w-full text-center bg-primary-600 text-white py-2 rounded-lg text-sm font-bold hover:bg-primary-700 transition-colors"
                        >
                          Compare Now
                        </Link>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-6 px-4">
                      <p className="text-sm text-gray-500">No properties added to compare.</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <img src={user.photo} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                  <span className="text-sm font-bold text-gray-700">{user.name.split(' ')[0]}</span>
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-[60]">
                    <Link to="/dashboard" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      <LayoutDashboard size={18} /> Dashboard
                    </Link>
                    <Link to="/dashboard/profile" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      <User size={18} /> My Profile
                    </Link>
                    <hr className="my-2 border-gray-100" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={18} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-1 text-gray-600 hover:text-primary-500 border border-gray-200 px-4 py-1.5 rounded-full text-sm font-medium transition-all hover:border-primary-500">
                <User size={18} />
                <span>Login / Profile</span>
              </Link>
            )}
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-primary-500 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50 hover:text-primary-500'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="flex flex-wrap items-center px-5 gap-y-4 gap-x-6">
              <Link to="/search" onClick={() => setIsOpen(false)} className="text-gray-600 flex items-center gap-2">
                <Search size={20} /> Search
              </Link>
              <Link to="/favorites" onClick={() => setIsOpen(false)} className="text-gray-600 flex items-center gap-2 relative">
                <Heart size={20} /> Favorites
                {favorites.length > 0 && (
                  <span className="bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>
              <Link to="/compare" onClick={() => setIsOpen(false)} className="text-gray-600 flex items-center gap-2 relative">
                <GitCompare size={20} /> Compare
                {compareList.length > 0 && (
                  <span className="bg-blue-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                    {compareList.length}
                  </span>
                )}
              </Link>
              <Link to="/login" onClick={() => setIsOpen(false)} className="text-gray-600 flex items-center gap-2">
                <User size={20} /> Profile
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
