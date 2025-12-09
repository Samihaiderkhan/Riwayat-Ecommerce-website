import React from 'react';

const Toasts = ({ toasts = [] }) => {
  return (
    <div className="fixed bottom-6 right-6 z-80 flex flex-col gap-3 items-end">
      {toasts.map(t => (
        <div key={t.id} className="bg-white border border-stone-100 shadow-lg px-4 py-3 rounded-md text-sm text-gray-800 w-72 animate-fade-in-up">
          {t.message}
        </div>
      ))}
    </div>
  );
};

export default Toasts;
