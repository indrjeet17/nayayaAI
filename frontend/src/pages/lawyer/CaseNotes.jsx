import React, { useState } from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { useNotification } from '../../context/NotificationContext';

export const CaseNotes = () => {
  const { showToast } = useNotification();
  const [notes, setNotes] = useState([
    { title: 'Property Claim - Rohan', text: 'Checked deeds from 1998. The boundaries align with the client\'s registry.', date: '2 hours ago' },
    { title: 'Contract Audit - Suman', text: 'Section 4 lacks liability limitation. Recommend adding indemnity caps.', date: 'Yesterday' }
  ]);
  const [newTitle, setNewTitle] = useState('');
  const [newText, setNewText] = useState('');

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newTitle || !newText) return;
    setNotes([{ title: newTitle, text: newText, date: 'Just now' }, ...notes]);
    setNewTitle('');
    setNewText('');
    showToast('Case note added successfully', 'success');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Active Case Notes</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {notes.map((note, idx) => (
            <Card key={idx} className="bg-slate-900 border border-slate-800 text-white p-5 space-y-2">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-bold text-indigo-400">{note.title}</h4>
                <span className="text-[10px] text-slate-500">{note.date}</span>
              </div>
              <p className="text-xs text-slate-350 leading-relaxed font-sans">{note.text}</p>
            </Card>
          ))}
        </div>
        <Card className="bg-slate-900 border border-slate-800 text-white p-5 h-fit space-y-4">
          <h3 className="text-sm font-bold">New Note</h3>
          <form onSubmit={handleAddNote} className="space-y-3">
            <input 
              type="text" 
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Case / Client title" 
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:border-indigo-500"
            />
            <textarea 
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              rows={4}
              placeholder="Write case analysis..." 
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:border-indigo-500"
            />
            <Button type="submit" className="w-full text-xs py-2 bg-indigo-600 border-none">Add Note</Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default CaseNotes;
