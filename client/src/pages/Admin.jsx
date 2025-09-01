import React from 'react';
import AdminPanel from '../components/AdminPanel';

const Admin = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Administrator Panel</h1>
      <AdminPanel />
    </div>
  );
};

export default Admin;
