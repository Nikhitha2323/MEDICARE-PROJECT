import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import {
  FileText, Package, Users, TrendingUp,
  Clock, AlertTriangle, CheckCircle, Calendar
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        if (user?.role === 'doctor') {
          const token = localStorage.getItem('token');
          const res = await axios.get('http://localhost:5000/api/doctor/dashboard', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setDashboardData(res.data);
        }
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      }
    };

    fetchDashboardData();
  }, [user]);

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-500 text-blue-600 bg-blue-50',
      green: 'bg-green-500 text-green-600 bg-green-50',
      purple: 'bg-purple-500 text-purple-600 bg-purple-50',
      orange: 'bg-orange-500 text-orange-600 bg-orange-50',
      red: 'bg-red-500 text-red-600 bg-red-50'
    };
    return colors[color]?.split(' ') || colors.blue.split(' ');
  };

  // Loading state
  if (!dashboardData) {
    return <div className="p-6 text-center">Loading dashboard...</div>;
  }

  // Define stats config dynamically for doctor
  const getDoctorStats = () => ([
    { label: "Today's Appointments", value: dashboardData.appointmentsToday, icon: Calendar, color: 'blue' },
    { label: 'Prescriptions Written', value: dashboardData.prescriptionsWritten, icon: FileText, color: 'green' },
    { label: 'Patients Treated', value: dashboardData.patientsTreated, icon: Users, color: 'purple' },
    { label: 'Pending Reviews', value: dashboardData.pendingReviews, icon: Clock, color: 'orange' }
  ]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Doctor Dashboard
        </h1>
        <p className="text-gray-600">
          Welcome back, {user?.name}! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {getDoctorStats().map((stat, index) => {
          const Icon = stat.icon;
          const [bgColor, textColor, cardBg] = getColorClasses(stat.color);
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${cardBg}`}>
                  <Icon className={`w-6 h-6 ${textColor}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-blue-600" />
            Recent Activities
          </h2>
          <div className="space-y-4">
            {dashboardData.recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-700 text-sm">{activity}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
            Quick Actions
          </h2>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <span className="font-medium text-gray-900">Create New Prescription</span>
              <p className="text-sm text-gray-600">Write a new prescription for a patient</p>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <span className="font-medium text-gray-900">View Patient Records</span>
              <p className="text-sm text-gray-600">Access patient medical history</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
