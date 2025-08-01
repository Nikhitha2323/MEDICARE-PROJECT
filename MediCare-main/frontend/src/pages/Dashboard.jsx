import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
  FileText,
  Package,
  Users,
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle,
  Calendar
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const getDashboardData = () => {
    switch (user?.role) {
      case 'doctor':
        return {
          title: 'Doctor Dashboard',
          stats: [
            { label: 'Today\'s Appointments', value: '12', icon: Calendar, color: 'blue' },
            { label: 'Prescriptions Written', value: '28', icon: FileText, color: 'green' },
            { label: 'Patients Treated', value: '156', icon: Users, color: 'purple' },
            { label: 'Pending Reviews', value: '4', icon: Clock, color: 'orange' }
          ],
          recentActivities: [
            'Created prescription for John Doe - Amoxicillin',
            'Updated patient record for Jane Smith',
            'Reviewed lab results for Mike Johnson',
            'Scheduled follow-up for Sarah Wilson'
          ]
        };
      case 'pharmacist':
        return {
          title: 'Pharmacist Dashboard',
          stats: [
            { label: 'Prescriptions Filled', value: '45', icon: FileText, color: 'blue' },
            { label: 'Low Stock Items', value: '8', icon: AlertTriangle, color: 'red' },
            { label: 'Inventory Value', value: '$24.5K', icon: Package, color: 'green' },
            { label: 'Orders Pending', value: '12', icon: Clock, color: 'orange' }
          ],
          recentActivities: [
            'Dispensed medication for prescription #1234',
            'Updated inventory - Paracetamol restocked',
            'Validated prescription from Dr. Smith',
            'Processed insurance claim for patient'
          ]
        };
      case 'patient':
        return {
          title: 'Patient Dashboard',
          stats: [
            { label: 'Active Prescriptions', value: '3', icon: FileText, color: 'blue' },
            { label: 'Upcoming Appointments', value: '1', icon: Calendar, color: 'green' },
            { label: 'Medications Due', value: '2', icon: Clock, color: 'orange' },
            { label: 'Health Records', value: '15', icon: Users, color: 'purple' }
          ],
          recentActivities: [
            'Received new prescription from Dr. Johnson',
            'Picked up medication from City Pharmacy',
            'Scheduled appointment for next week',
            'Updated health insurance information'
          ]
        };
      case 'admin':
        return {
          title: 'Admin Dashboard',
          stats: [
            { label: 'Total Users', value: '1,245', icon: Users, color: 'blue' },
            { label: 'System Uptime', value: '99.9%', icon: CheckCircle, color: 'green' },
            { label: 'Monthly Revenue', value: '$45.2K', icon: TrendingUp, color: 'purple' },
            { label: 'Support Tickets', value: '23', icon: AlertTriangle, color: 'orange' }
          ],
          recentActivities: [
            'Added new doctor account for Dr. Williams',
            'Updated system security policies',
            'Generated monthly compliance report',
            'Processed pharmacy license renewal'
          ]
        };
      default:
        return {
          title: 'Dashboard',
          stats: [],
          recentActivities: []
        };
    }
  };

  const dashboardData = getDashboardData();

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

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {dashboardData.title}
        </h1>
        <p className="text-gray-600">
          Welcome back, {user?.name}! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {dashboardData.stats.map((stat, index) => {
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

      {/* Main Grid */}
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
            {user?.role === 'doctor' && (
              <>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">Create New Prescription</span>
                  <p className="text-sm text-gray-600">Write a new prescription for a patient</p>
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">View Patient Records</span>
                  <p className="text-sm text-gray-600">Access patient medical history</p>
                </button>
              </>
            )}

            {user?.role === 'pharmacist' && (
              <>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">Process Prescription</span>
                  <p className="text-sm text-gray-600">Validate and fill prescriptions</p>
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">Update Inventory</span>
                  <p className="text-sm text-gray-600">Manage medication stock levels</p>
                </button>
              </>
            )}

            {user?.role === 'patient' && (
              <>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">View My Prescriptions</span>
                  <p className="text-sm text-gray-600">Check active prescriptions</p>
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">Schedule Appointment</span>
                  <p className="text-sm text-gray-600">Book a new appointment</p>
                </button>
              </>
            )}

            {user?.role === 'admin' && (
              <>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">Manage Users</span>
                  <p className="text-sm text-gray-600">Add or modify user accounts</p>
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">System Reports</span>
                  <p className="text-sm text-gray-600">View analytics and reports</p>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
