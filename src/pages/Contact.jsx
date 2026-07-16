import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact Form Submitted:', formData);
    toast.success('Message sent! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      details: '+1 (234) 567-890',
      description: 'Mon-Fri from 9am to 6pm.'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: 'support@estatehub.com',
      description: 'We reply within 24 hours.'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: '123 Real Estate Ave, NY',
      description: 'New York, NY 10001, USA'
    }
  ];

  return (
    <div className="pt-20 pb-20 bg-gray-50">
      {/* Header */}
      <section className="bg-primary-900 text-white py-20 mb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Get In Touch</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto opacity-80">
            Have questions about a property or our services? Our team is here to help you every step of the way.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Whether you're looking to buy, rent, or sell, we're ready to provide the professional guidance you need.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((item, idx) => (
                <div key={idx} className="flex gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="bg-primary-50 p-3 rounded-xl text-primary-600 h-fit">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-primary-600 font-bold mb-1">{item.details}</p>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links placeholder */}
            <div className="pt-8">
              <h4 className="font-bold text-gray-900 mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                  <button key={social} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 text-gray-400 hover:text-primary-600 hover:border-primary-600 transition-all">
                    <Globe size={20} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                      placeholder="e.g. john@example.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                      placeholder="+1 (234) 567-890"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                      placeholder="How can we help?"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Your Message</label>
                  <textarea
                    rows="6"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none transition-all resize-none"
                    placeholder="Describe your requirements in detail..."
                  ></textarea>
                </div>
                <button type="submit" className="w-full md:w-auto bg-primary-600 text-white font-extrabold px-10 py-4 rounded-xl hover:bg-primary-700 transition-all flex items-center justify-center gap-3 shadow-lg shadow-primary-200">
                  <Send size={20} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-20">
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 h-[450px] relative overflow-hidden">
            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-primary-600 mx-auto mb-4" />
                <p className="text-gray-500 font-bold">Interactive Map Integration Placeholder</p>
                <p className="text-gray-400 text-sm">123 Real Estate Ave, Suite 100, New York, NY 10001</p>
              </div>
            </div>
            {/* Overlay information */}
            <div className="absolute bottom-10 left-10 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-sm hidden md:block">
              <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                <Clock size={18} className="text-primary-600" />
                Office Hours
              </h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p className="flex justify-between gap-8"><span>Monday - Friday:</span> <span className="font-bold">9:00 AM - 6:00 PM</span></p>
                <p className="flex justify-between gap-8"><span>Saturday:</span> <span className="font-bold">10:00 AM - 4:00 PM</span></p>
                <p className="flex justify-between gap-8"><span>Sunday:</span> <span className="font-bold">Closed</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
