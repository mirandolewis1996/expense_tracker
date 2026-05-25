import React from 'react';
import { AnimatePresence } from 'framer-motion';
import ExpenseItem from './ExpenseItem';
import { Receipt } from 'lucide-react';

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="glass p-12 rounded-2xl flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-[var(--text-muted)] bg-opacity-10 rounded-full flex items-center justify-center mb-4">
          <Receipt size={40} className="text-[var(--text-muted)]" />
        </div>
        <h3 className="text-xl font-semibold mb-2">No expenses found</h3>
        <p className="text-[var(--text-muted)] max-w-sm">
          Looks like you haven't added any expenses yet or no expenses match your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
