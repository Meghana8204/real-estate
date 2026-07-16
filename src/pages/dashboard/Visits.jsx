import React from 'react';
import { Calendar, MapPin, Clock, XCircle, CheckCircle } from 'lucide-react';
import { useVisits } from '../../context/VisitContext';

const Visits = () => {
  const { visits, cancelVisit } = useVisits();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Scheduled Visits</h1>
        <p className="text-gray-500">Track and manage your upcoming property tours.</p>
      </div>

      {visits.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
          <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-500">
            <Calendar size={40} />
          </div>
          <h2 className="text-xl font-bold mb-2">No visits scheduled</h2>
          <p className="text-gray-500">You haven't scheduled any property visits yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visits.map((visit) => (
            <div key={visit.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col sm:flex-row">
              <div className="sm:w-32 h-32 sm:h-auto">
                <img src={visit.propertyImage} alt={visit.propertyTitle} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{visit.propertyTitle}</h3>
                    <div className="flex items-center gap-2 text-xs font-bold px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full w-fit">
                      <Clock size={12} />
                      {visit.status}
                    </div>
                  </div>
                  <button
                    onClick={() => cancelVisit(visit.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <XCircle size={20} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={16} className="text-primary-500" />
                    <span>{visit.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={16} className="text-primary-500" />
                    <span>{visit.time}</span>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button className="flex-1 py-2 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    Reschedule
                  </button>
                  <button className="flex-1 py-2 text-xs font-bold bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Visits;
