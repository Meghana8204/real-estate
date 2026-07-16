import React from 'react';
import {
  Heart,
  Calendar,
  MessageSquare,
  Eye,
  Clock
} from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import { useVisits } from '../../context/VisitContext';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const DashboardHome = () => {
  const { favorites } = useFavorites();
  const { visits } = useVisits();

  const stats = [
    { label: 'Saved Properties', value: favorites.length.toString(), icon: Heart, color: 'bg-red-50 text-red-600' },
    { label: 'Scheduled Visits', value: visits.length.toString(), icon: Calendar, color: 'bg-blue-50 text-blue-600' },
    { label: 'My Inquiries', value: '8', icon: MessageSquare, color: 'bg-green-50 text-green-600' },
    { label: 'Recently Viewed', value: '24', icon: Eye, color: 'bg-purple-50 text-purple-600' },
  ];

  const data = [
    { name: 'Mon', views: 400 },
    { name: 'Tue', views: 300 },
    { name: 'Wed', views: 600 },
    { name: 'Thu', views: 800 },
    { name: 'Fri', views: 500 },
    { name: 'Sat', views: 900 },
    { name: 'Sun', views: 700 },
  ];

  const recentActivities = [
    { id: 1, action: 'Scheduled a visit', target: 'Modern Apartment NY', time: '2 hours ago' },
    { id: 2, action: 'Added to favorites', target: 'Luxury Villa LA', time: '5 hours ago' },
    { id: 3, action: 'Inquired about', target: 'Office Space Chicago', time: 'Yesterday' },
    { id: 4, action: 'Profile updated', target: 'Successfully', time: '2 days ago' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500">Welcome back, Alex! Here's what's happening with your account.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`p-4 rounded-xl ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold">Property Views</h3>
            <select className="text-sm border-none bg-gray-50 rounded-lg px-3 py-1 outline-none font-medium">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip />
                <Area type="monotone" dataKey="views" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex gap-4">
                <div className="bg-gray-50 p-2.5 rounded-lg self-start">
                  <Clock size={18} className="text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {activity.action} <span className="text-primary-600">{activity.target}</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 text-sm font-bold text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all border border-gray-100">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
