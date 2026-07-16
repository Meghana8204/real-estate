import React from 'react';
import { Home, Users, Award, ShieldCheck, CheckCircle2, MapPin } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Properties Listed', value: '15,000+', icon: Home },
    { label: 'Happy Customers', value: '10,000+', icon: Users },
    { label: 'Awards Won', value: '25+', icon: Award },
    { label: 'Cities Covered', value: '100+', icon: MapPin },
  ];

  return (
    <div className="pt-20 pb-20">
      {/* Hero Section */}
      <section className="bg-primary-900 text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">About EstateHub</h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto opacity-80">
            We are dedicated to redefining the real estate experience through innovation, transparency, and a customer-first approach.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000"
                alt="Modern Building"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl hidden md:block">
                <p className="text-primary-600 text-5xl font-extrabold mb-2">10+</p>
                <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Years of Experience</p>
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Our Story</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Founded in 2014, EstateHub began with a simple vision: to make finding a home as easy as booking a hotel. Over the past decade, we've grown from a small startup to one of the most trusted names in the real estate industry.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We believe that a home is more than just four walls and a roof; it's a place where memories are made and dreams are realized. That's why we're committed to providing our users with the tools and information they need to make informed decisions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {[
                  'Innovation at our core',
                  'Customer-first approach',
                  'Transparency in every deal',
                  'Commitment to excellence'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary-600" size={20} />
                    <span className="font-bold text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
                <div className="bg-primary-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-600">
                  <stat.icon size={32} />
                </div>
                <p className="text-4xl font-extrabold text-gray-900 mb-2">{stat.value}</p>
                <p className="text-gray-500 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-blue-600">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower people to find their perfect home by providing a seamless, transparent, and technology-driven platform that connects buyers, sellers, and agents effectively.
              </p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
              <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-green-600">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the global leader in real estate technology, setting the standard for how properties are discovered, transacted, and managed in the digital age.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
