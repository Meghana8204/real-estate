import React from 'react';
import { MessageSquare, ExternalLink, Clock, User, Building } from 'lucide-react';
import { Link } from 'react-router-dom';

const Inquiries = () => {
  const mockInquiries = [
    {
      id: 1,
      property: 'Modern Apartment NY',
      agent: 'John Smith',
      date: '2023-12-10',
      status: 'Responded',
      message: 'I am interested in viewing this property this weekend.'
    },
    {
      id: 2,
      property: 'Luxury Villa LA',
      agent: 'Sarah Johnson',
      date: '2023-12-08',
      status: 'Pending',
      message: 'Is the price negotiable?'
    },
    {
      id: 3,
      property: 'Office Space Chicago',
      agent: 'Michael Chen',
      date: '2023-12-05',
      status: 'Closed',
      message: 'Need info about parking facilities.'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Inquiries</h1>
        <p className="text-gray-500">Track your conversations with agents about properties.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Property / Agent</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Inquiry Date</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Last Message</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockInquiries.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-6">
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900 flex items-center gap-2">
                        <Building size={14} className="text-primary-500" />
                        {item.property}
                      </span>
                      <span className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                        <User size={14} className="text-gray-400" />
                        {item.agent}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock size={16} className="text-gray-300" />
                      {item.date}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <p className="text-sm text-gray-500 line-clamp-1 max-w-xs">{item.message}</p>
                  </td>
                  <td className="px-6 py-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      item.status === 'Responded' ? 'bg-green-50 text-green-600' :
                      item.status === 'Pending' ? 'bg-yellow-50 text-yellow-600' :
                      'bg-gray-50 text-gray-500'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <button className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-bold text-sm">
                      View Details
                      <ExternalLink size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {mockInquiries.length === 0 && (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
          <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
            <MessageSquare size={40} />
          </div>
          <h2 className="text-xl font-bold mb-2">No inquiries yet</h2>
          <p className="text-gray-500">You haven't sent any messages to agents yet.</p>
        </div>
      )}
    </div>
  );
};

export default Inquiries;
