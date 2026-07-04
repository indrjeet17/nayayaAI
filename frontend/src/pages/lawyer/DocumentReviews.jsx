import React, { useState } from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { useNotification } from '../../context/NotificationContext';
import { FiFileText, FiCheck, FiX, FiEdit3 } from 'react-icons/fi';

export const DocumentReviews = () => {
  const { showToast } = useNotification();
  const [documents, setDocuments] = useState([
    { id: 'doc_1', title: 'Property Tenancy Legal Notice', type: 'Legal Notice', client: 'Rohan Deshmukh', status: 'Pending Review' },
    { id: 'doc_2', title: 'Maternity Benefit Dispute Draft', type: 'Complaint', client: 'Preeti Sharma', status: 'Pending Review' },
  ]);

  const handleAction = (id, action) => {
    showToast(`Document ${id} ${action}`, action === 'Approved' ? 'success' : 'danger');
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Document Review Pipeline</h2>
      <div className="space-y-4">
        {documents.map((doc) => (
          <Card key={doc.id} className="bg-slate-900 border border-slate-800 text-white p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-indigo-950 text-indigo-400 rounded-xl flex items-center justify-center shrink-0">
                <FiFileText className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold">{doc.title}</h4>
                <p className="text-[10px] text-slate-450 font-medium">Client: {doc.client} • Format: {doc.type}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => handleAction(doc.id, 'Approved')}
                className="px-3 py-1.5 bg-emerald-950 text-emerald-450 rounded-xl text-xs font-bold transition-all"
              >
                Approve
              </button>
              <button 
                onClick={() => handleAction(doc.id, 'Rejected')}
                className="px-3 py-1.5 bg-rose-950 text-rose-455 rounded-xl text-xs font-bold transition-all"
              >
                Reject
              </button>
              <button 
                onClick={() => showToast('Edits mode enabled', 'info')}
                className="px-3 py-1.5 bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1"
              >
                <FiEdit3 className="h-3.5 w-3.5" /> Edit
              </button>
            </div>
          </Card>
        ))}
        {documents.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-xs">
            All reviews completed! No documents pending.
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentReviews;
