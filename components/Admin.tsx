
import React from 'react';
import { UserRole } from '../types';
import { ShieldCheck, Users, FileText, Settings } from 'lucide-react';

const Admin: React.FC = () => {
  const mockUsers = [
    { id: 1, name: 'Faisal Khan', email: 'faisal@fit.com', status: 'Active', plan: 'Pro' },
    { id: 2, name: 'Sarah Ahmed', email: 'sarah@fit.com', status: 'Active', plan: 'Free' },
    { id: 3, name: 'John Doe', email: 'john@fit.com', status: 'Inactive', plan: 'Free' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <ShieldCheck className="text-green-500" />
        <h2 className="text-2xl font-bold">Admin Panel</h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800">
          <Users className="text-blue-500 mb-2" size={20} />
          <h4 className="text-2xl font-black">12.5k</h4>
          <p className="text-[10px] text-zinc-500 uppercase font-bold">Total Users</p>
        </div>
        <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800">
          <FileText className="text-purple-500 mb-2" size={20} />
          <h4 className="text-2xl font-black">450</h4>
          <p className="text-[10px] text-zinc-500 uppercase font-bold">Diet Plans</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-sm text-zinc-400 uppercase tracking-wider">User Management</h3>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
          <table className="w-full text-xs text-left">
            <thead className="bg-zinc-800 text-zinc-400">
              <tr>
                <th className="px-4 py-3 font-bold uppercase">User</th>
                <th className="px-4 py-3 font-bold uppercase">Plan</th>
                <th className="px-4 py-3 font-bold uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {mockUsers.map(user => (
                <tr key={user.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-bold">{user.name}</p>
                    <p className="text-zinc-500">{user.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded ${user.plan === 'Pro' ? 'bg-green-500 text-black' : 'bg-zinc-700 text-zinc-300'} font-bold`}>
                      {user.plan}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-zinc-400 hover:text-white"><Settings size={14}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;
