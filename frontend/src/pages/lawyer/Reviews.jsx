import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiStar } from 'react-icons/fi';

export const Reviews = () => {
  const reviews = [
    { reviewer: 'Neha G.', rating: 5, comment: 'Adv. Rohan provided clear insights on family heritage laws. Highly recommended!', date: '3 days ago' },
    { reviewer: 'Vijay K.', rating: 5, comment: 'Draft was reviewed quickly. The legal notice got a positive outcome.', date: '1 week ago' },
    { reviewer: 'Aarav P.', rating: 4, comment: 'Very professional. Understood civil code complexities very well.', date: '2 weeks ago' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Client Reviews & Feedback</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((rev, idx) => (
          <Card key={idx} className="bg-slate-900 border border-slate-800 text-white p-5 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold">{rev.reviewer}</span>
              <div className="flex items-center text-amber-500 gap-0.5">
                {[...Array(rev.rating)].map((_, i) => (
                  <FiStar key={i} className="h-3.5 w-3.5 fill-amber-500" />
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-350 font-sans italic leading-relaxed">
              "{rev.comment}"
            </p>
            <span className="text-[10px] text-slate-500 block pt-1">{rev.date}</span>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
