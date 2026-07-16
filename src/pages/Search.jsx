import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search as SearchIcon, MapPin, X, SlidersHorizontal } from 'lucide-react';
import { properties } from '../data/properties';
import PropertyCard from '../components/property/PropertyCard';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState(properties);
  const location = useLocation();
  const navigate = useNavigate();

  // Get query param if exists
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('q') || '';
    setSearchTerm(query);
    filterProperties(query);
  }, [location.search]);

  const filterProperties = (query) => {
    const filtered = properties.filter(p =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.city.toLowerCase().includes(query.toLowerCase()) ||
      p.address.toLowerCase().includes(query.toLowerCase()) ||
      p.type.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?q=${searchTerm}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">Search Properties</h1>
          <form onSubmit={handleSearch} className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
            <input
              type="text"
              placeholder="Search by city, neighborhood, or property type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-none shadow-lg focus:ring-2 focus:ring-primary-500 text-lg outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            )}
          </form>
        </div>

        <div className="flex justify-between items-center mb-8 border-b border-gray-200 pb-4">
          <p className="text-gray-600 font-medium">
            Showing <span className="text-gray-900 font-bold">{results.length}</span> results
          </p>
          <button className="flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700">
            <SlidersHorizontal size={18} />
            Advanced Filters
          </button>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
              <SearchIcon size={40} />
            </div>
            <h2 className="text-2xl font-bold mb-2">No results found</h2>
            <p className="text-gray-500 mb-8">Try adjusting your search or filters to find what you're looking for.</p>
            <button
              onClick={() => {setSearchTerm(''); navigate('/search');}}
              className="text-primary-600 font-bold hover:underline"
            >
              Clear all searches
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
