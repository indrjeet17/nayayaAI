import React, { useState } from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiBook, FiPlus, FiTrash2 } from 'react-icons/fi';
import Button from '../../components/ui/Button';

export const Articles = () => {
  const [articles, setArticles] = useState([
    { title: "Women's Rights in Parental Property", cat: 'Family Law', reads: '1.2k' },
    { title: "E-Commerce Refund Regulations", cat: 'Consumer Rights', reads: '840' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">Articles Moderator</h2>
        <Button size="sm" icon={FiPlus} className="bg-purple-800 border-none">Publish New Article</Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((art, idx) => (
          <Card key={idx} className="bg-slate-900 border border-slate-800 text-white p-5 flex justify-between items-center">
            <div>
              <span className="px-2 py-0.5 rounded text-[8px] font-bold bg-purple-950 text-purple-400 uppercase tracking-wider">{art.cat}</span>
              <h4 className="text-sm font-bold mt-2">{art.title}</h4>
              <p className="text-[10px] text-slate-500 mt-1 font-medium">{art.reads} unique reader views</p>
            </div>
            <button className="p-1 text-slate-500 hover:text-red-400 transition-colors">
              <FiTrash2 className="h-4 w-4" />
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Articles;
