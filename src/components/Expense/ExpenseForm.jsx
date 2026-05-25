import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { PlusCircle, X } from 'lucide-react';
import { CATEGORIES } from '../../utils/constants';

export default function ExpenseForm({ onSubmit, initialData = null, onCancel = null }) {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: CATEGORIES[0],
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount || !formData.date) return;
    
    onSubmit({
      ...formData,
      id: initialData ? initialData.id : uuidv4(),
      amount: parseFloat(formData.amount),
    });

    if (!initialData) {
      setFormData({
        title: '',
        amount: '',
        category: CATEGORIES[0],
        date: new Date().toISOString().split('T')[0],
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass p-6 rounded-2xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">{initialData ? 'Edit Expense' : 'Add New Expense'}</h3>
        {onCancel && (
          <button type="button" onClick={onCancel} className="text-[var(--text-muted)] hover:text-red-500">
            <X size={20} />
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--text-muted)] mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Groceries"
            className="w-full bg-transparent border border-[var(--border-color)] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--text-main)]"
            required
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-[var(--text-muted)] mb-1">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-2.5 text-[var(--text-muted)]">$</span>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                min="0.01"
                className="w-full bg-transparent border border-[var(--border-color)] rounded-xl pl-8 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--text-main)]"
                required
              />
            </div>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-[var(--text-muted)] mb-1">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full bg-transparent border border-[var(--border-color)] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--text-main)] [&::-webkit-calendar-picker-indicator]:dark:invert"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--text-muted)] mb-1">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full bg-transparent border border-[var(--border-color)] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--text-main)] appearance-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-[var(--bg-card-solid)]">
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-3 mt-4 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-500/30"
        >
          {initialData ? 'Update Expense' : (
            <>
              <PlusCircle size={20} /> Add Expense
            </>
          )}
        </button>
      </div>
    </form>
  );
}
