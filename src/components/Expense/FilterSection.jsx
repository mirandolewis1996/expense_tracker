import React from 'react';
import { Search, Filter } from 'lucide-react';
import { CATEGORIES } from '../../utils/constants';

export default function FilterSection({ filters, onFilterChange }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  return (
    <div className="glass p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center">
      <div className="relative flex-1 w-full">
        <Search className="absolute left-3 top-3 text-[var(--text-muted)]" size={20} />
        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search expenses..."
          className="w-full bg-[var(--bg-card-solid)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--text-main)]"
        />
      </div>

      <div className="flex gap-4 w-full md:w-auto">
        <div className="relative flex-1 md:w-48">
          <Filter className="absolute left-3 top-3 text-[var(--text-muted)]" size={20} />
          <select
            name="category"
            value={filters.category}
            onChange={handleChange}
            className="w-full bg-[var(--bg-card-solid)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--text-main)] appearance-none"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <input
          type="date"
          name="date"
          value={filters.date}
          onChange={handleChange}
          className="flex-1 md:w-40 bg-[var(--bg-card-solid)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--text-main)] [&::-webkit-calendar-picker-indicator]:dark:invert"
        />
      </div>
    </div>
  );
}
