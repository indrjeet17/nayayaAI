import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiFolder, FiPlus } from 'react-icons/fi';
import Button from '../../components/ui/Button';

export const Templates = () => {
  const templates = [
    { name: 'Right To Information Request Form', cat: 'Civil Rights', fields: 4 },
    { name: 'Residential Tenancy Dispute Notice', cat: 'Real Estate / Landlord', fields: 5 },
    { name: 'Consumer Protection Deficiency Complaint', cat: 'Consumer Protection', fields: 6 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">Global Form Templates Library</h2>
        <Button size="sm" icon={FiPlus} className="bg-purple-800 border-none">Create Template</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {templates.map((t, idx) => (
          <Card key={idx} className="bg-slate-900 border border-slate-800 text-white p-5 space-y-3">
            <div className="h-9 w-9 bg-purple-950 text-purple-400 rounded-xl flex items-center justify-center">
              <FiFolder className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[8px] font-bold text-slate-500 uppercase">{t.cat}</span>
              <h4 className="text-xs font-bold text-slate-200 mt-1">{t.name}</h4>
              <p className="text-[10px] text-slate-550 mt-1 font-medium">{t.fields} variable template inputs required</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Templates;
