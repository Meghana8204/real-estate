import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Building2, Home as HomeIcon, Warehouse, LandPlot, Store, TreePine, CheckCircle2, Star, ChevronRight, User } from 'lucide-react';
import { properties } from '../data/properties';
import { cities } from '../data/cities';
import { agents } from '../data/agents';
import { blogs } from '../data/blogs';
import { testimonials } from '../data/testimonials';
import PropertyCard from '../components/property/PropertyCard';

const Home = () => {
  const featuredProperties = properties.filter(p => p.featured);
  const navigate = useNavigate();
  const [heroSearch, setHeroSearch] = useState('');

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigate(`/search?q=${heroSearch}`);
    } else {
      navigate('/properties');
    }
  };

  const categories = [
    { name: 'Apartments', icon: Building2, count: 125 },
    { name: 'Villas', icon: HomeIcon, count: 48 },
    { name: 'Independent Houses', icon: Warehouse, count: 32 },
    { name: 'Plots', icon: LandPlot, count: 64 },
    { name: 'Commercial', icon: Store, count: 24 },
    { name: 'Farmhouses', icon: TreePine, count: 12 },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center pt-16">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-white text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Find Your Dream Home Today
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto text-gray-200">
            Discover apartments, villas, plots, and commercial spaces from trusted agents across the country.
          </p>

          <div className="bg-white p-4 rounded-xl shadow-2xl max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Location"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <select className="w-full px-4 py-3 rounded-lg border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>Buy or Rent</option>
                <option>Buy</option>
                <option>Rent</option>
              </select>
              <select className="w-full px-4 py-3 rounded-lg border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>Property Type</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Commercial</option>
              </select>
              <button
                onClick={handleHeroSearch}
                className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Search size={20} />
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Locations */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Locations</h2>
          <p className="text-gray-600">Explore properties in your favorite cities</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {cities.map((city) => (
            <Link key={city.id} to={`/properties?city=${city.name}`} className="group relative rounded-xl overflow-hidden aspect-[4/5] block">
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-bold text-lg">{city.name}</h3>
                <p className="text-xs text-gray-300">{city.propertyCount} Properties</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Property Categories */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Property Categories</h2>
            <p className="text-gray-600">Find exactly what you're looking for</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat) => (
              <div key={cat.name} className="bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                <div className="bg-primary-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <cat.icon size={28} className="text-primary-600 group-hover:text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{cat.name}</h3>
                <p className="text-sm text-gray-500">{cat.count} Items</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-gray-600">Hand-picked properties for you</p>
          </div>
          <Link to="/properties" className="text-primary-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
            View All <ChevronRight size={20} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-primary-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-16">Why Choose EstateHub</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="bg-primary-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={32} className="text-primary-400" />
              </div>
              <h3 className="text-xl font-bold">Verified Listings</h3>
              <p className="text-primary-100 opacity-80">Every property on our platform is verified for authenticity and quality.</p>
            </div>
            <div className="space-y-4">
              <div className="bg-primary-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <User size={32} className="text-primary-400" />
              </div>
              <h3 className="text-xl font-bold">Trusted Agents</h3>
              <p className="text-primary-100 opacity-80">We work with only the most professional and highly-rated agents in the industry.</p>
            </div>
            <div className="space-y-4">
              <div className="bg-primary-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search size={32} className="text-primary-400" />
              </div>
              <h3 className="text-xl font-bold">Easy Search</h3>
              <p className="text-primary-100 opacity-80">Our advanced filters make finding your dream home a simple and fast process.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Agents */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Agents</h2>
          <p className="text-gray-600">Professional experts at your service</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {agents.map((agent) => (
            <div key={agent.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-md transition-shadow">
              <img
                src={agent.photo}
                alt={agent.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-primary-50"
              />
              <h3 className="text-xl font-bold text-gray-900">{agent.name}</h3>
              <p className="text-primary-600 text-sm font-medium mb-4">{agent.specialization}</p>
              <div className="flex justify-center items-center gap-1 text-yellow-500 mb-4">
                <Star size={16} fill="currentColor" />
                <span className="font-bold">{agent.rating}</span>
                <span className="text-gray-400 text-sm font-normal">({agent.properties} listings)</span>
              </div>
              <button className="w-full py-2 border border-primary-600 text-primary-600 rounded-lg font-bold hover:bg-primary-600 hover:text-white transition-colors">
                Contact Agent
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-gray-600">Real feedback from real people</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-xl shadow-sm relative">
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{t.text}"</p>
                <div className="absolute top-8 right-8 text-primary-100">
                  <Star size={40} fill="currentColor" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Property News */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest Property News</h2>
          <p className="text-gray-600">Keep up with the real estate market</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div key={blog.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-xl mb-4">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded text-xs font-bold uppercase">
                  {blog.category}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-2">{blog.date}</p>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                {blog.title}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
