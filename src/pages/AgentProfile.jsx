import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star, MapPin, Phone, Mail,
  MessageSquare, ChevronRight, Globe,
  ShieldCheck, Award, Users
} from 'lucide-react';
import { agents } from '../data/agents';
import { properties } from '../data/properties';
import PropertyCard from '../components/property/PropertyCard';

const AgentProfile = () => {
  const { id } = useParams();
  const agent = agents.find(a => a.id === parseInt(id));

  if (!agent) {
    return <div className="pt-24 text-center">Agent not found</div>;
  }

  const agentProperties = properties.filter(p => p.agentId === agent.id);

  const stats = [
    { label: 'Experience', value: agent.experience, icon: ShieldCheck },
    { label: 'Properties', value: agent.properties, icon: Award },
    { label: 'Rating', value: agent.rating, icon: Star },
    { label: 'Total Sales', value: '45+', icon: Users },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4">
        {/* Profile Header Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-12">
          <div className="h-40 bg-gradient-to-r from-primary-600 to-primary-800"></div>
          <div className="px-8 pb-10">
            <div className="relative flex flex-col md:flex-row gap-8 -mt-16">
              <img
                src={agent.photo}
                alt={agent.name}
                className="w-40 h-40 rounded-3xl object-cover border-8 border-white shadow-lg"
              />
              <div className="md:pt-20 flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{agent.name}</h1>
                    <div className="flex flex-wrap items-center gap-4 text-gray-500 font-medium">
                      <span className="text-primary-600 font-bold">{agent.specialization} Agent</span>
                      <span className="flex items-center gap-1.5"><MapPin size={16} className="text-gray-400" /> New York, NY</span>
                      <span className="flex items-center gap-1.5"><Star size={16} className="text-yellow-500 fill-yellow-500" /> {agent.rating} Rating</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="bg-primary-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-primary-700 transition-all flex items-center gap-2">
                      <MessageSquare size={20} />
                      Send Message
                    </button>
                    <button className="bg-gray-900 text-white font-bold px-6 py-3 rounded-xl hover:bg-black transition-all flex items-center gap-2">
                      <Phone size={20} />
                      Call Agent
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 border-t border-gray-100 pt-10">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-2xl font-extrabold text-gray-900">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* About & Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">About {agent.name.split(' ')[0]}</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {agent.about}
              </p>
              <div className="space-y-4 pt-6 border-t border-gray-50">
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail size={20} className="text-primary-500" />
                  <span className="font-medium">{agent.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Phone size={20} className="text-primary-500" />
                  <span className="font-medium">{agent.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Globe size={20} className="text-primary-500" />
                  <span className="font-medium">www.{agent.name.toLowerCase().replace(' ', '')}.com</span>
                </div>
              </div>
            </div>

            <div className="bg-primary-900 rounded-3xl p-8 text-white shadow-xl">
              <h3 className="text-xl font-bold mb-4">Request a Consultation</h3>
              <p className="text-primary-100 mb-8 text-sm opacity-80">Book a private session with {agent.name.split(' ')[0]} to discuss your property needs.</p>
              <form className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 outline-none focus:bg-white/20 transition-all placeholder:text-white/40" />
                <input type="email" placeholder="Email" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 outline-none focus:bg-white/20 transition-all placeholder:text-white/40" />
                <button className="w-full bg-white text-primary-900 font-bold py-3 rounded-xl hover:bg-primary-50 transition-all">
                  Request Now
                </button>
              </form>
            </div>
          </div>

          {/* Current Listings */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Current Listings ({agentProperties.length})</h2>
              <Link to="/properties" className="text-primary-600 font-bold text-sm hover:underline">View All Properties</Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {agentProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
              {agentProperties.length === 0 && (
                <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-gray-300">
                  <p className="text-gray-500 font-medium">This agent currently has no active listings.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentProfile;
