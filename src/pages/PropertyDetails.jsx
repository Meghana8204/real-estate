import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Bed, Bath, Square, MapPin, Heart, GitCompare, Share2,
  Calendar, Phone, Mail, CheckCircle, ChevronLeft, ChevronRight,
  ShieldCheck, ArrowRight, Star
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { properties } from '../data/properties';
import { agents } from '../data/agents';
import PropertyCard from '../components/property/PropertyCard';
import { useVisits } from '../context/VisitContext';
import VisitModal from '../components/property/VisitModal';

const PropertyDetails = () => {
  const { id } = useParams();
  const property = properties.find(p => p.id === parseInt(id));
  const agent = agents.find(a => a.id === property.agentId);
  const [activeImage, setActiveImage] = useState(0);
  const { scheduleVisit } = useVisits();
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);

  const [visitForm, setVisitForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: ''
  });

  const handleVisitSubmit = (e) => {
    e.preventDefault();
    scheduleVisit({
      ...visitForm,
      propertyId: property.id,
      propertyTitle: property.title,
      propertyImage: property.images[0]
    });
    setVisitForm({ name: '', email: '', phone: '', date: '', time: '' });
  };

  if (!property) {
    return <div className="pt-20 text-center">Property not found</div>;
  }

  const similarProperties = properties
    .filter(p => p.type === property.type && p.id !== property.id)
    .slice(0, 3);

  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4">
        {/* Breadcrumbs & Navigation */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-primary-600">Home</Link>
          <ChevronRight size={14} />
          <Link to="/properties" className="hover:text-primary-600">Properties</Link>
          <ChevronRight size={14} />
          <span className="text-gray-900 font-medium truncate">{property.title}</span>
        </div>

        {/* Title and Action Buttons */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                property.purpose === 'buy' ? 'bg-primary-600 text-white' : 'bg-green-600 text-white'
              }`}>
                For {property.purpose}
              </span>
              <span className="text-gray-500 text-sm font-medium">Property ID: EH-{property.id}00{property.id}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">{property.title}</h1>
            <p className="flex items-center gap-1.5 text-gray-500">
              <MapPin size={18} className="text-primary-500" />
              {property.address}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right mr-4 hidden md:block">
              <p className="text-gray-500 text-sm font-medium mb-1">Price</p>
              <p className="text-4xl font-extrabold text-primary-600">
                ${property.price.toLocaleString()}
                {property.purpose === 'rent' && <span className="text-lg font-bold text-gray-400"> /mo</span>}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsVisitModalOpen(true)}
                className="bg-primary-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all flex items-center gap-2 shadow-lg shadow-primary-100"
              >
                <Calendar size={20} />
                Schedule Visit
              </button>
              <button className="bg-white border border-gray-200 p-3 rounded-xl hover:bg-gray-50 transition-colors shadow-sm text-gray-700">
                <Heart size={20} />
              </button>
              <button className="bg-white border border-gray-200 p-3 rounded-xl hover:bg-gray-50 transition-colors shadow-sm text-gray-700">
                <GitCompare size={20} />
              </button>
              <button className="bg-white border border-gray-200 p-3 rounded-xl hover:bg-gray-50 transition-colors shadow-sm text-gray-700">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 p-2">
              <div className="rounded-xl overflow-hidden mb-2">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  spaceBetween={10}
                  slidesPerView={1}
                  navigation={{
                    nextEl: '.swiper-button-next-custom',
                    prevEl: '.swiper-button-prev-custom',
                  }}
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 5000 }}
                  className="aspect-video relative group"
                >
                  {property.images.map((img, idx) => (
                    <SwiperSlide key={idx}>
                      <img src={img} alt={property.title} className="w-full h-full object-cover" />
                    </SwiperSlide>
                  ))}

                  {/* Custom Navigation Buttons */}
                  <button className="swiper-button-prev-custom absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100">
                    <ChevronLeft size={24} />
                  </button>
                  <button className="swiper-button-next-custom absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100">
                    <ChevronRight size={24} />
                  </button>
                </Swiper>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    className="flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 border-transparent hover:border-primary-600 transition-all"
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Overview */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-6">Property Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex items-center gap-4">
                  <div className="bg-primary-50 p-3 rounded-xl text-primary-600">
                    <Bed size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Bedrooms</p>
                    <p className="font-bold text-gray-900">{property.bedrooms} Rooms</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-primary-50 p-3 rounded-xl text-primary-600">
                    <Bath size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Bathrooms</p>
                    <p className="font-bold text-gray-900">{property.bathrooms} Baths</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-primary-50 p-3 rounded-xl text-primary-600">
                    <Square size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Area</p>
                    <p className="font-bold text-gray-900">{property.area} sqft</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-primary-50 p-3 rounded-xl text-primary-600">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Status</p>
                    <p className="font-bold text-gray-900">{property.status}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-4">Description</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {property.description}
              </p>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4">
                {property.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle size={18} className="text-green-500" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-8">
            {/* Pricing (Mobile) */}
            <div className="md:hidden bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <p className="text-gray-500 text-sm font-medium mb-1">Price</p>
              <p className="text-3xl font-extrabold text-primary-600">
                ${property.price.toLocaleString()}
                {property.purpose === 'rent' && <span className="text-lg font-bold text-gray-400"> /mo</span>}
              </p>
            </div>

            {/* Schedule Visit Form */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h3 className="text-xl font-bold mb-6">Schedule a Visit</h3>
              <form onSubmit={handleVisitSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={visitForm.name}
                    onChange={(e) => setVisitForm({...visitForm, name: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={visitForm.email}
                    onChange={(e) => setVisitForm({...visitForm, email: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    required
                    value={visitForm.phone}
                    onChange={(e) => setVisitForm({...visitForm, phone: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input
                      type="date"
                      required
                      value={visitForm.date}
                      onChange={(e) => setVisitForm({...visitForm, date: e.target.value})}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                    <input
                      type="time"
                      required
                      value={visitForm.time}
                      onChange={(e) => setVisitForm({...visitForm, time: e.target.value})}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                  </div>
                </div>
                <button type="submit" className="w-full bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition-all flex items-center justify-center gap-2">
                  <Calendar size={20} />
                  Book Tour
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  <img src={agent.photo} alt={agent.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900">{agent.name}</h4>
                    <p className="text-sm text-gray-500">{agent.specialization}</p>
                    <div className="flex items-center gap-1 text-yellow-500 mt-1">
                      <Star size={14} fill="currentColor" />
                      <span className="text-xs font-bold">{agent.rating} Rating</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 py-2.5 border border-primary-600 text-primary-600 rounded-lg font-bold hover:bg-primary-50 transition-colors">
                    <Phone size={18} />
                    Call
                  </button>
                  <button className="flex items-center justify-center gap-2 py-2.5 bg-gray-900 text-white rounded-lg font-bold hover:bg-black transition-colors">
                    <Mail size={18} />
                    Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <div className="mt-20">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Similar Properties</h2>
                <p className="text-gray-600">You might also be interested in these</p>
              </div>
              <Link to="/properties" className="text-primary-600 font-bold flex items-center gap-1">
                View All <ArrowRight size={20} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {similarProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        )}
        <VisitModal
          isOpen={isVisitModalOpen}
          onClose={() => setIsVisitModalOpen(false)}
          property={property}
        />
      </div>
    </div>
  );
};

export default PropertyDetails;
