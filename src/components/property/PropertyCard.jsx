import React from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, Square, MapPin, Heart, GitCompare } from 'lucide-react';
import toast from 'react-hot-toast';
import { useFavorites } from '../../context/FavoritesContext';
import { useCompare } from '../../context/CompareContext';

const PropertyCard = ({ property }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isInCompare, addToCompare, removeFromCompare } = useCompare();

  const favorite = isFavorite(property.id);
  const inCompare = isInCompare(property.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    toggleFavorite(property.id);
    if (!favorite) {
      toast.success('Added to favorites!');
    } else {
      toast.error('Removed from favorites');
    }
  };

  const handleCompareClick = (e) => {
    e.preventDefault();
    if (inCompare) {
      removeFromCompare(property.id);
      toast.error('Removed from comparison');
    } else {
      addToCompare(property.id);
      // CompareContext alert handles the limit
      if (!inCompare) toast.success('Added to comparison');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-shadow">
      <div className="relative">
        <Link to={`/properties/${property.id}`}>
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            property.purpose === 'buy' ? 'bg-primary-600 text-white' : 'bg-green-600 text-white'
          }`}>
            For {property.purpose}
          </span>
        </div>
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button
            onClick={handleFavoriteClick}
            className={`p-2 rounded-full transition-colors shadow-sm ${
              favorite ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-700 hover:text-red-500 hover:bg-white'
            }`}
          >
            <Heart size={18} fill={favorite ? "currentColor" : "none"} />
          </button>
          <button
            onClick={handleCompareClick}
            className={`p-2 rounded-full transition-colors shadow-sm ${
              inCompare ? 'bg-primary-600 text-white' : 'bg-white/90 text-gray-700 hover:text-primary-600 hover:bg-white'
            }`}
          >
            <GitCompare size={18} />
          </button>
        </div>
        {property.featured && (
          <div className="absolute bottom-4 left-4">
            <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded text-xs font-bold uppercase">
              Featured
            </span>
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1">
            <Link to={`/properties/${property.id}`} className="hover:text-primary-600 transition-colors">
              {property.title}
            </Link>
          </h3>
        </div>

        <p className="text-gray-500 text-sm flex items-center gap-1 mb-4">
          <MapPin size={14} />
          {property.address}
        </p>

        <div className="grid grid-cols-3 gap-4 border-y border-gray-50 py-4 mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Bed size={18} className="text-primary-500" />
            <span className="text-sm font-medium">{property.bedrooms} Bed</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Bath size={18} className="text-primary-500" />
            <span className="text-sm font-medium">{property.bathrooms} Bath</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Square size={18} className="text-primary-500" />
            <span className="text-sm font-medium">{property.area} sqft</span>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <span className="text-2xl font-bold text-primary-600">
              ${property.price.toLocaleString()}
            </span>
            {property.purpose === 'rent' && <span className="text-gray-500 text-sm font-normal"> /mo</span>}
          </div>
          <Link
            to={`/properties/${property.id}`}
            className="text-primary-600 text-sm font-bold hover:underline"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
