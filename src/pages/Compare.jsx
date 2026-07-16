import React from 'react';
import { Link } from 'react-router-dom';
import { X, Check, Minus } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { properties } from '../data/properties';

const Compare = () => {
  const { compareList, removeFromCompare } = useCompare();
  const compareProperties = properties.filter(p => compareList.includes(p.id));

  if (compareProperties.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Compare Properties</h1>
        <p className="text-gray-600 mb-8">You haven't added any properties to compare yet.</p>
        <Link to="/properties" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors">
          Browse Properties
        </Link>
      </div>
    );
  }

  const features = [
    { label: 'Price', key: 'price', format: (v) => `$${v.toLocaleString()}` },
    { label: 'Location', key: 'city' },
    { label: 'Property Type', key: 'type' },
    { label: 'Area', key: 'area', format: (v) => `${v} sqft` },
    { label: 'Bedrooms', key: 'bedrooms' },
    { label: 'Bathrooms', key: 'bathrooms' },
    { label: 'Parking', key: 'parking' },
    { label: 'Status', key: 'status' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-10 text-center">Compare Properties</h1>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="p-6 min-w-[200px] bg-gray-50/50">Features</th>
                {compareProperties.map(p => (
                  <th key={p.id} className="p-6 min-w-[250px] relative group">
                    <button
                      onClick={() => removeFromCompare(p.id)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X size={20} />
                    </button>
                    <img src={p.images[0]} alt={p.title} className="w-full h-40 object-cover rounded-xl mb-4" />
                    <h3 className="font-bold text-gray-900 line-clamp-1">{p.title}</h3>
                    <Link to={`/properties/${p.id}`} className="text-primary-600 text-sm font-bold hover:underline">View Details</Link>
                  </th>
                ))}
                {[...Array(Math.max(0, 4 - compareProperties.length))].map((_, i) => (
                  <th key={i} className="p-6 min-w-[250px] bg-gray-50/20 border-l border-gray-50">
                    <div className="h-40 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center">
                      <Link to="/properties" className="text-gray-400 hover:text-primary-600 font-medium">Add Property</Link>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {features.map((feature, idx) => (
                <tr key={feature.key} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}>
                  <td className="p-6 font-bold text-gray-700 border-r border-gray-50">{feature.label}</td>
                  {compareProperties.map(p => (
                    <td key={p.id} className="p-6 text-gray-600 font-medium border-r border-gray-50 last:border-r-0">
                      {feature.format ? feature.format(p[feature.key]) : p[feature.key]}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 4 - compareProperties.length))].map((_, i) => (
                    <td key={i} className="p-6 border-r border-gray-50 last:border-r-0">
                      <Minus className="text-gray-200" />
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-6 font-bold text-gray-700 border-r border-gray-50">Amenities</td>
                {compareProperties.map(p => (
                  <td key={p.id} className="p-6 border-r border-gray-50 last:border-r-0">
                    <ul className="space-y-2">
                      {p.amenities.slice(0, 5).map(a => (
                        <li key={a} className="flex items-center gap-2 text-sm text-gray-600">
                          <Check size={14} className="text-green-500" />
                          {a}
                        </li>
                      ))}
                      {p.amenities.length > 5 && <li className="text-xs text-gray-400">+{p.amenities.length - 5} more</li>}
                    </ul>
                  </td>
                ))}
                {[...Array(Math.max(0, 4 - compareProperties.length))].map((_, i) => (
                  <td key={i} className="p-6 border-r border-gray-50 last:border-r-0"></td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Compare;
