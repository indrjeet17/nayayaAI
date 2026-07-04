import React, { useState } from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { useNotification } from '../../context/NotificationContext';
import { FiUser, FiTrash2, FiUserCheck, FiUserX } from 'react-icons/fi';

export const Users = () => {
  const { showToast } = useNotification();
  const [usersList, setUsersList] = useState([
    { id: 'usr_001', name: 'Aarav Patel', email: 'citizen@test.com', role: 'Citizen', joined: '2026-01-15', status: 'Active' },
    { id: 'usr_002', name: 'Rohan Sharma', email: 'lawyer@test.com', role: 'Lawyer', joined: '2026-02-10', status: 'Active' },
    { id: 'usr_003', name: 'Preeti Sharma', email: 'preeti.sharma@outlook.com', role: 'Citizen', joined: '2026-03-22', status: 'Active' },
  ]);

  const handleDelete = (id, name) => {
    showToast(`Suspended user account: ${name}`, 'danger');
    setUsersList(prev => prev.filter(u => u.id !== id));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Registered Users Database</h2>
      <Card className="bg-slate-900 border border-slate-800 text-white p-5">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-850 text-slate-400 font-bold uppercase pb-3">
              <th className="pb-3 pl-2">User Details</th>
              <th className="pb-3">Role</th>
              <th className="pb-3">Joined Date</th>
              <th className="pb-3">Status</th>
              <th className="pb-3 text-right pr-2">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850 text-slate-300">
            {usersList.map((u) => (
              <tr key={u.id} className="hover:bg-slate-850/20">
                <td className="py-3 font-semibold pl-2 flex items-center gap-2">
                  <div className="h-8 w-8 bg-purple-950 text-purple-400 font-bold rounded-lg flex items-center justify-center">
                    {u.name.charAt(0)}
                  </div>
                  <div>
                    {u.name}
                    <span className="block text-[10px] text-slate-500 font-normal">{u.email}</span>
                  </div>
                </td>
                <td className="py-3 text-slate-400">{u.role}</td>
                <td className="py-3 text-slate-400">{u.joined}</td>
                <td className="py-3">
                  <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold bg-teal-950 text-teal-400">
                    {u.status}
                  </span>
                </td>
                <td className="py-3 text-right pr-2">
                  <button 
                    onClick={() => handleDelete(u.id, u.name)}
                    className="p-1 text-rose-400 hover:text-rose-300 transition-colors"
                    title="Suspend Account"
                  >
                    <FiTrash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default Users;
