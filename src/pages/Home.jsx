import React, { useState, useMemo } from 'react';
import { useExpenses } from '../hooks/useExpenses';
import SummaryCard from '../components/Dashboard/SummaryCard';
import ExpenseChart from '../components/Dashboard/ExpenseChart';
import ExpenseForm from '../components/Expense/ExpenseForm';
import ExpenseList from '../components/Expense/ExpenseList';
import FilterSection from '../components/Expense/FilterSection';
import ConfirmDialog from '../components/UI/ConfirmDialog';
import { TrendingUp, TrendingDown, ArrowRightLeft } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Home() {
  const { expenses, addExpense, updateExpense, deleteExpense } = useExpenses();
  const [editingExpense, setEditingExpense] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, expense: null });
  const [filters, setFilters] = useState({ search: '', category: 'All', date: '' });

  // Calculate Summaries
  const totalExpenses = useMemo(() => {
    return expenses.reduce((acc, curr) => acc + parseFloat(curr.amount), 0);
  }, [expenses]);

  const currentMonthExpenses = useMemo(() => {
    const currentMonth = new Date().getMonth();
    return expenses
      .filter((exp) => new Date(exp.date).getMonth() === currentMonth)
      .reduce((acc, curr) => acc + parseFloat(curr.amount), 0);
  }, [expenses]);

  const maxCategory = useMemo(() => {
    if (expenses.length === 0) return { category: 'N/A', amount: 0 };
    const categoryTotals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + parseFloat(curr.amount);
      return acc;
    }, {});
    
    let maxCat = Object.keys(categoryTotals)[0];
    for (const cat in categoryTotals) {
      if (categoryTotals[cat] > categoryTotals[maxCat]) {
        maxCat = cat;
      }
    }
    return { category: maxCat, amount: categoryTotals[maxCat] };
  }, [expenses]);

  // Filter Data
  const filteredExpenses = useMemo(() => {
    return expenses.filter((exp) => {
      const matchSearch = exp.title.toLowerCase().includes(filters.search.toLowerCase());
      const matchCategory = filters.category === 'All' || exp.category === filters.category;
      const matchDate = !filters.date || exp.date === filters.date;
      return matchSearch && matchCategory && matchDate;
    }).sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date descending
  }, [expenses, filters]);

  // Handlers
  const handleExpenseSubmit = (expenseData) => {
    if (editingExpense) {
      updateExpense(expenseData);
      setEditingExpense(null);
      toast.success('Expense updated successfully!');
    } else {
      addExpense(expenseData);
      toast.success('Expense added successfully!');
    }
  };

  const handleDeleteRequest = (expense) => {
    setDeleteConfirm({ isOpen: true, expense });
  };

  const handleConfirmDelete = () => {
    if (deleteConfirm.expense) {
      deleteExpense(deleteConfirm.expense.id);
      toast.info('Expense deleted.');
    }
    setDeleteConfirm({ isOpen: false, expense: null });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Dashboard Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="Total Expenses"
          amount={totalExpenses}
          icon={<TrendingDown size={28} />}
          gradient="from-indigo-500 to-purple-500"
        />
        <SummaryCard
          title="This Month"
          amount={currentMonthExpenses}
          icon={<ArrowRightLeft size={28} />}
          gradient="from-emerald-400 to-teal-500"
        />
        <SummaryCard
          title={`Top Category: ${maxCategory.category}`}
          amount={maxCategory.amount}
          icon={<TrendingUp size={28} />}
          gradient="from-orange-400 to-red-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Form & Chart */}
        <div className="lg:col-span-1 space-y-8">
          <ExpenseForm
            onSubmit={handleExpenseSubmit}
            initialData={editingExpense}
            onCancel={editingExpense ? () => setEditingExpense(null) : null}
          />
          <ExpenseChart data={expenses} />
        </div>

        {/* Right Column: Filters & List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold">Recent Transactions</h2>
            <span className="bg-[var(--color-primary)] text-white text-xs px-3 py-1 rounded-full">
              {filteredExpenses.length} found
            </span>
          </div>
          <FilterSection filters={filters} onFilterChange={setFilters} />
          
          <div className="glass p-6 rounded-2xl min-h-[500px]">
            <ExpenseList
              expenses={filteredExpenses}
              onEdit={setEditingExpense}
              onDelete={handleDeleteRequest}
            />
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Expense"
        message={`Are you sure you want to delete "${deleteConfirm.expense?.title}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false, expense: null })}
      />
    </div>
  );
}
