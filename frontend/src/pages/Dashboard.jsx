import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, GraduationCap, BookOpen, IndianRupee } from 'lucide-react';

const DashboardCard = ({ title, value, icon: Icon, colorClass }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 flex items-center space-x-4 border border-gray-100 dark:border-gray-700">
    <div className={`p-4 rounded-xl ${colorClass}`}>
      <Icon className="text-white h-6 w-6" />
    </div>
    <div>
      <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/dashboard/stats');
        setStats(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const chartData = [
    { name: 'Mon', Present: 120, Absent: 10 },
    { name: 'Tue', Present: 115, Absent: 15 },
    { name: 'Wed', Present: 125, Absent: 5 },
    { name: 'Thu', Present: 110, Absent: 20 },
    { name: 'Fri', Present: 130, Absent: 0 }
  ];

  if (!stats) return <div className="text-gray-500">Loading Dashboard...</div>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          title="Total Students" 
          value={stats.totalStudents} 
          icon={Users} 
          colorClass="bg-blue-500" 
        />
        <DashboardCard 
          title="Total Faculty" 
          value={stats.totalFaculty} 
          icon={GraduationCap} 
          colorClass="bg-purple-500" 
        />
        <DashboardCard 
          title="Active Courses" 
          value={stats.totalCourses} 
          icon={BookOpen} 
          colorClass="bg-orange-500" 
        />
        <DashboardCard 
          title="Revenue (INR)" 
          value={`₹${stats.financials.collectedRevenue}`} 
          icon={IndianRupee} 
          colorClass="bg-brand-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">Attendance Overview</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <Tooltip />
                <Area type="monotone" dataKey="Present" stroke="#22c55e" fillOpacity={1} fill="url(#colorPresent)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
