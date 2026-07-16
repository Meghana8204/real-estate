import React, { useState } from 'react';
import { Search, Filter, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import { properties } from '../data/properties';
import PropertyCard from '../components/property/PropertyCard';
import FilterSidebar from '../components/property/FilterSidebar';

const PropertyListing = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4">
        {/* Header Search Section */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by keyword, location, or property ID..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
            <button className="bg-primary-600 text-white px-8 py-2.5 rounded-lg font-bold hover:bg-primary-700 transition-colors">
              Search
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <FilterSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-center bg-white rounded-xl shadow-sm px-6 py-4 mb-8 gap-4">
              <div className="text-gray-600">
                <span className="font-bold text-gray-900">{properties.length}</span> Properties Found
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="flex items-center gap-2 border border-gray-200 rounded-lg p-1 lg:hidden">
                  <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700"
                  >
                    <Filter size={18} />
                    Filters
                  </button>
                </div>

                <div className="flex items-center gap-2 border border-gray-200 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-primary-50 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <LayoutGrid size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-primary-50 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <List size={20} />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500 whitespace-nowrap">Sort by:</span>
                  <select className="text-sm font-medium bg-transparent outline-none cursor-pointer text-gray-900">
                    <option>Newest First</option>
                    <option>Price Low to High</option>
                    <option>Price High to Low</option>
                    <option>Popularity</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Property Grid */}
            <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center gap-2">
                <button className="p-2 border border-gray-200 rounded-lg text-gray-400 cursor-not-allowed">Previous</button>
                <button className="w-10 h-10 bg-primary-600 text-white rounded-lg font-bold">1</button>
                <button className="w-10 h-10 border border-gray-200 text-gray-600 rounded-lg font-bold hover:bg-gray-100">2</button>
                <button className="w-10 h-10 border border-gray-200 text-gray-600 rounded-lg font-bold hover:bg-gray-100">3</button>
                <button className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100">Next</button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyListing;
