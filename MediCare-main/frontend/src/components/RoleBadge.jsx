import React from 'react';

const RoleBadge = ({ role }) => {
  const getRoleStyles = (role) => {
    switch (role?.toLowerCase()) {
      case 'doctor':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pharmacist':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'patient':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'admin':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getRoleStyles(role)}`}>
      {role?.charAt(0).toUpperCase() + role?.slice(1)}
    </span>
  );
};

export default RoleBadge;