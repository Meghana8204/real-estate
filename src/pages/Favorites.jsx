import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { properties } from '../data/properties';
import PropertyCard from '../components/property/PropertyCard';

const Favorites = () => {
  const { favorites } = useFavorites();
  const favoriteProperties = properties.filter(p => favorites.includes(p.id));

  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">My Favorites</h1>
          <p className="text-gray-600">You have {favoriteProperties.length} properties saved</p>
        </div>

        {favoriteProperties.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
              <Heart size={40} />
            </div>
            <h2 className="text-2xl font-bold mb-4">No Favorites Yet</h2>
            <p className="text-gray-500 mb-8">Start browsing and save properties you love!</p>
            <Link to="/properties" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors">
              Explore Properties
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favoriteProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
