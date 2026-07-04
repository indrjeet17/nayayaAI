import React, { useState } from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { useNotification } from '../../context/NotificationContext';
import { FiShield, FiCheck, FiX, FiAlertTriangle } from 'react-icons/fi';

export const Lawyers = () => {
  const { showToast } = useNotification();
  const [lawyersList, setLawyersList] = useState([
    { id: 'LWY-001', name: 'Adv. Rohan Sharma', spec: 'Civil & Property Disputes', status: 'Verified' },
    { id: 'LWY-002', name: 'Adv. Anjali Mehta', spec: 'Women & Family Law', status: 'Verified' },
    { id: 'LWY-902', name: 'Adv. Sameer Sen', spec: 'Criminal & Bail petitions', status: 'Verification Pending' }
  ]);

  const handleVerify = (id, name) => {
    showToast(`Advocate ${name} has been verified successfully`, 'success');
    setLawyersList(prev => prev.map(l => l.id === id ? { ...l, status: 'Verified' } : l));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Advocates Registry Verification Board</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {lawyersList.map((l) => (
          <Card key={l.id} className="bg-slate-900 border border-slate-800 text-white p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-slate-500 font-bold uppercase">{l.id}</span>
              <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold ${
                l.status === 'Verified' ? 'bg-teal-950 text-teal-400' : 'bg-amber-950 text-amber-400 animate-pulse'
              }`}>
                {l.status}
              </span>
            </div>
            <div>
              <h4 className="text-sm font-bold">{l.name}</h4>
              <p className="text-xs text-slate-450 font-sans mt-0.5">{l.spec}</p>
            </div>
            {l.status !== 'Verified' && (
              <button 
                onClick={() => handleVerify(l.id, l.name)}
                className="w-full py-2 bg-purple-800 hover:bg-purple-750 text-white font-bold rounded-xl text-xs transition-colors"
              >
                Approve & Verify
              </button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Lawyers;
