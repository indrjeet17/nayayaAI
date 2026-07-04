import React from 'react';
import { motion } from 'framer-motion';

export const TimelineItem = ({ title, description, date, status, isLast = false, index }) => {
  const statusColors = {
    upcoming: 'bg-slate-200 dark:bg-slate-700 text-slate-500',
    current: 'bg-primary/10 text-primary border border-primary/30 ring-4 ring-primary/10',
    completed: 'bg-green-100 dark:bg-green-950 text-green-600 dark:text-green-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className="flex gap-4 relative pb-6"
    >
      {/* Vert line */}
      {!isLast && (
        <span className="absolute left-[15px] top-[30px] bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800" />
      )}

      {/* Circle indicator */}
      <div className={`h-8 w-8 rounded-full shrink-0 flex items-center justify-center font-semibold text-xs z-10 ${statusColors[status] || statusColors.upcoming}`}>
        {index + 1}
      </div>

      {/* Content */}
      <div className="flex-1 pt-1">
        <div className="flex items-center justify-between flex-wrap gap-1">
          <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">{title}</h4>
          {date && <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">{date}</span>}
        </div>
        <p className="text-xs text-slate-550 dark:text-slate-400 mt-1 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

export const Timeline = ({ items }) => {
  return (
    <div className="w-full pl-2">
      {items.map((item, idx) => (
        <TimelineItem
          key={idx}
          index={idx}
          title={item.title}
          description={item.description}
          date={item.date}
          status={item.status}
          isLast={idx === items.length - 1}
        />
      ))}
    </div>
  );
};

export default Timeline;
