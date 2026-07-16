import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import { agents } from '../data/agents';

const Agents = () => {
  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Meet Our Professional Agents</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Our agents are among the most experienced and successful in the industry, dedicated to helping you find your perfect property.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent) => (
            <div key={agent.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-shadow">
              <div className="p-8 text-center">
                <div className="relative inline-block mb-6">
                  <img
                    src={agent.photo}
                    alt={agent.name}
                    className="w-32 h-32 rounded-2xl object-cover border-4 border-primary-50"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-yellow-900 px-2 py-0.5 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm">
                    <Star size={12} fill="currentColor" />
                    {agent.rating}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-1">{agent.name}</h3>
                <p className="text-primary-600 font-medium mb-4">{agent.specialization}</p>

                <div className="flex justify-center gap-6 mb-8 border-y border-gray-50 py-4">
                  <div className="text-center">
                    <p className="text-xs text-gray-400 font-bold uppercase mb-1">Experience</p>
                    <p className="font-bold text-gray-700">{agent.experience}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-400 font-bold uppercase mb-1">Properties</p>
                    <p className="font-bold text-gray-700">{agent.properties}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                    <Phone size={16} className="text-primary-500" />
                    <span>{agent.phone}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                    <Mail size={16} className="text-primary-500" />
                    <span>{agent.email}</span>
                  </div>
                </div>

                <Link
                  to={`/agents/${agent.id}`}
                  className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-black transition-all flex items-center justify-center gap-2"
                >
                  View Profile
                  <ChevronRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Agents;
