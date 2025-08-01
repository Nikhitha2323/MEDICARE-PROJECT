import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  FileText, 
  Package, 
  BarChart3, 
  Users,
  Stethoscope,
  Pill
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useAuth();

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      roles: ['doctor', 'patient', 'pharmacist', 'admin']
    },
    {
      name: 'Prescriptions',
      path: '/prescriptions',
      icon: FileText,
      roles: ['doctor', 'patient', 'pharmacist']
    },
    {
      name: 'Inventory',
      path: '/inventory',
      icon: Package,
      roles: ['pharmacist', 'admin']
    },
    {
      name: 'Reports',
      path: '/reports',
      icon: BarChart3,
      roles: ['admin', 'doctor']
    },
    {
      name: 'User Management',
      path: '/admin/users',
      icon: Users,
      roles: ['admin']
    }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(user?.role)
  );

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white shadow-lg border-r border-gray-200 z-40">
      <div className="p-6">
        <nav className="space-y-2">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center space-x-3 px-4 py-2">
            {user?.role === 'doctor' && <Stethoscope className="w-5 h-5 text-blue-600" />}
            {user?.role === 'pharmacist' && <Pill className="w-5 h-5 text-green-600" />}
            {user?.role === 'admin' && <Users className="w-5 h-5 text-purple-600" />}
            {user?.role === 'patient' && <FileText className="w-5 h-5 text-orange-600" />}
            <div>
              <p className="text-sm font-medium text-gray-900 capitalize">{user?.role}</p>
              <p className="text-xs text-gray-500">Role</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;