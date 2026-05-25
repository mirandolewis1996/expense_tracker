import React from 'react';

export default function SummaryCard({ title, amount, icon, gradient }) {
  return (
    <div className={`glass p-6 rounded-2xl relative overflow-hidden group`}>
      <div className={`absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-gradient-to-br ${gradient} rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500`}></div>
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
          <p className="text-sm text-[var(--text-muted)] font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold">${amount.toFixed(2)}</h3>
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
