import React, { useState } from 'react';
import Modal from '../common/Modal';
import { Calendar, Clock, User, Mail, Phone, Send } from 'lucide-react';
import { useVisits } from '../../context/VisitContext';

const VisitModal = ({ isOpen, onClose, property }) => {
  const { scheduleVisit } = useVisits();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    scheduleVisit({
      ...formData,
      propertyId: property.id,
      propertyTitle: property.title,
      propertyImage: property.images[0]
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Schedule a Property Visit">
      <div className="mb-6 flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
        <img src={property.images[0]} className="w-16 h-16 rounded-xl object-cover" alt="" />
        <div>
          <p className="font-bold text-gray-900 truncate max-w-[250px]">{property.title}</p>
          <p className="text-xs text-primary-600 font-bold">${property.price.toLocaleString()}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text" required placeholder="Name"
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none text-sm"
            />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="email" required placeholder="Email"
              value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none text-sm"
            />
          </div>
        </div>
        <div className="relative">
          <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            type="tel" required placeholder="Phone"
            value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none text-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative">
            <Calendar className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="date" required
              value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none text-sm"
            />
          </div>
          <div className="relative">
            <Clock className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="time" required
              value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none text-sm"
            />
          </div>
        </div>
        <textarea
          placeholder="Special requests or questions..." rows="3"
          value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none text-sm resize-none"
        ></textarea>
        <button type="submit" className="w-full bg-primary-600 text-white font-bold py-3 rounded-xl hover:bg-primary-700 transition-all flex items-center justify-center gap-2">
          <Send size={18} />
          Confirm Visit
        </button>
      </form>
    </Modal>
  );
};

export default VisitModal;
