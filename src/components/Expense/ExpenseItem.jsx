import React from 'react';
import { motion } from 'framer-motion';
import { Edit2, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

export default function ExpenseItem({ expense, onEdit, onDelete }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      className="glass-solid p-4 rounded-xl flex items-center justify-between group hover:shadow-lg transition-shadow"
    >
      <div className="flex items-center gap-4">
        <div className="hidden md:flex w-12 h-12 rounded-full bg-[var(--color-primary)] bg-opacity-10  items-center justify-center text-[var(--color-primary)] font-semibold text-lg">
          {expense.category.substring(0, 2).toUpperCase()}
        </div>
        <div>
          <h4 className="font-medium text-[var(--text-main)]">{expense.title}</h4>
          <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] mt-1">
            <span>{expense.category}</span>
            <span>•</span>
            <span>{format(new Date(expense.date), 'MMM dd, yyyy')}</span>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row items-center gap-4">
        <span className="font-bold text-lg text-[var(--text-main)]">
          ${parseFloat(expense.amount).toFixed(2)}
        </span>
        <div className="flex items-center gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(expense)}
            className="p-2 text-blue-500 hover:bg-blue-500 hover:bg-opacity-10 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(expense)}
            className="p-2 text-red-500 hover:bg-red-500 hover:bg-opacity-10 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
