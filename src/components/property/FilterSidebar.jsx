import React from 'react';
import { X } from 'lucide-react';

const FilterSidebar = ({ isOpen, onClose }) => {
  const filterGroups = [
    {
      title: 'Location',
      type: 'select',
      options: ['All Locations', 'New York', 'Los Angeles', 'Chicago', 'Miami', 'Austin', 'Boston']
    },
    {
      title: 'Property Type',
      type: 'checkbox',
      options: ['Apartment', 'Villa', 'Independent House', 'Plot', 'Commercial Office', 'Shop', 'Farmhouse']
    },
    {
      title: 'Buy / Rent',
      type: 'radio',
      name: 'purpose',
      options: ['All', 'Buy', 'Rent']
    },
    {
      title: 'Price Range',
      type: 'range',
      min: 0,
      max: 5000000
    },
    {
      title: 'Bedrooms',
      type: 'buttons',
      options: ['1', '2', '3', '4', '5+']
    },
    {
      title: 'Bathrooms',
      type: 'buttons',
      options: ['1', '2', '3', '4+']
    },
    {
      title: 'Construction Status',
      type: 'checkbox',
      options: ['Ready to Move', 'New Launch', 'Resale']
    }
  ];

  return (
    <div className={`fixed inset-0 z-[60] lg:relative lg:inset-auto lg:z-0 lg:block ${isOpen ? 'block' : 'hidden'}`}>
      <div className="absolute inset-0 bg-black/50 lg:hidden" onClick={onClose}></div>
      <div className="relative w-80 max-w-[90vw] h-full lg:h-auto bg-white lg:bg-transparent shadow-xl lg:shadow-none p-6 lg:p-0 overflow-y-auto">
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <h2 className="text-xl font-bold">Filters</h2>
          <button onClick={onClose}><X size={24} /></button>
        </div>

        <div className="space-y-8 bg-white lg:border lg:border-gray-100 lg:rounded-xl lg:p-6">
          {filterGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-bold text-gray-900 mb-4">{group.title}</h3>

              {group.type === 'select' && (
                <select className="w-full p-2.5 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-primary-500 outline-none">
                  {group.options.map(opt => <option key={opt}>{opt}</option>)}
                </select>
              )}

              {group.type === 'checkbox' && (
                <div className="space-y-2">
                  {group.options.map(opt => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500" />
                      <span className="text-sm text-gray-600">{opt}</span>
                    </label>
                  ))}
                </div>
              )}

              {group.type === 'radio' && (
                <div className="space-y-2">
                  {group.options.map(opt => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name={group.name} className="w-4 h-4 text-primary-600 focus:ring-primary-500" />
                      <span className="text-sm text-gray-600">{opt}</span>
                    </label>
                  ))}
                </div>
              )}

              {group.type === 'range' && (
                <div className="space-y-4">
                  <input type="range" className="w-full accent-primary-600" min={group.min} max={group.max} />
                  <div className="flex justify-between text-xs text-gray-500 font-medium">
                    <span>${group.min.toLocaleString()}</span>
                    <span>${group.max.toLocaleString()}</span>
                  </div>
                </div>
              )}

              {group.type === 'buttons' && (
                <div className="flex flex-wrap gap-2">
                  {group.options.map(opt => (
                    <button key={opt} className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:border-primary-600 hover:text-primary-600 transition-colors">
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="pt-4 space-y-3">
            <button className="w-full bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition-colors">
              Apply Filters
            </button>
            <button className="w-full text-gray-500 font-bold py-2 hover:text-gray-900 transition-colors">
              Clear All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
