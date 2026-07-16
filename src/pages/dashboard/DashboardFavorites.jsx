import React from 'react';
import { Heart, Trash2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext';
import { properties } from '../../data/properties';
import toast from 'react-hot-toast';

const DashboardFavorites = () => {
  const { favorites, toggleFavorite } = useFavorites();
  const favoriteProperties = properties.filter(p => favorites.includes(p.id));

  const handleRemove = (id) => {
    toggleFavorite(id);
    toast.error('Removed from favorites');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Favorites</h1>
        <p className="text-gray-500">Manage all your saved properties in one place.</p>
      </div>

      {favoriteProperties.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
          <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
            <Heart size={40} />
          </div>
          <h2 className="text-xl font-bold mb-2">No favorites saved</h2>
          <p className="text-gray-500 mb-8">You haven't saved any properties yet. Start exploring!</p>
          <Link to="/properties" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors">
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {favoriteProperties.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col sm:flex-row group">
              <div className="sm:w-48 h-48 sm:h-auto overflow-hidden">
                <img
                  src={p.images[0]}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-900 line-clamp-1">{p.title}</h3>
                    <p className="text-primary-600 font-bold">${p.price.toLocaleString()}</p>
                  </div>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mb-4">
                    <span className="truncate">{p.address}</span>
                  </p>
                  <div className="flex gap-4 text-xs font-medium text-gray-400">
                    <span>{p.bedrooms} Beds</span>
                    <span>{p.bathrooms} Baths</span>
                    <span>{p.area} sqft</span>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <Link
                    to={`/properties/${p.id}`}
                    className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <ExternalLink size={16} />
                    View
                  </Link>
                  <button
                    onClick={() => handleRemove(p.id)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold border border-red-100 text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardFavorites;
