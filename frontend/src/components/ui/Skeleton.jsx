import React from 'react';

export const Skeleton = ({ variant = 'rect', width, height, className = '' }) => {
  const styles = {
    rect: 'rounded-xl',
    circle: 'rounded-full',
    text: 'rounded h-4 w-full mb-2',
  };

  const style = {};
  if (width) style.width = width;
  if (height) style.height = height;

  return (
    <div
      className={`shimmer ${styles[variant]} ${className}`}
      style={style}
    />
  );
};

export const ChatSkeleton = () => (
  <div className="space-y-6 py-4">
    <div className="flex gap-4 items-start max-w-xl">
      <Skeleton variant="circle" className="h-8 w-8 shrink-0" />
      <div className="space-y-2 flex-1">
        <Skeleton variant="rect" className="h-4 w-3/4" />
        <Skeleton variant="rect" className="h-4 w-1/2" />
      </div>
    </div>
    <div className="flex gap-4 items-start max-w-2xl justify-end ml-auto">
      <div className="space-y-2 flex-1 items-end flex flex-col">
        <Skeleton variant="rect" className="h-4 w-5/6" />
        <Skeleton variant="rect" className="h-4 w-2/3" />
      </div>
      <Skeleton variant="circle" className="h-8 w-8 shrink-0" />
    </div>
    <div className="flex gap-4 items-start max-w-lg">
      <Skeleton variant="circle" className="h-8 w-8 shrink-0" />
      <div className="space-y-2 flex-1">
        <Skeleton variant="rect" className="h-4 w-full" />
        <Skeleton variant="rect" className="h-4 w-5/6" />
        <Skeleton variant="rect" className="h-4 w-1/3" />
      </div>
    </div>
  </div>
);

export default Skeleton;
