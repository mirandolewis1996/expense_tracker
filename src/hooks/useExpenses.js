import { useState, useEffect } from 'react';

const INITIAL_STATE = [];

export function useExpenses() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem('expenses');
      return saved ? JSON.parse(saved) : INITIAL_STATE;
    } catch (error) {
      console.error('Failed to parse expenses from local storage:', error);
      return INITIAL_STATE;
    }
  });

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  const updateExpense = (updatedExpense) => {
    setExpenses((prev) =>
      prev.map((exp) => (exp.id === updatedExpense.id ? updatedExpense : exp))
    );
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  return {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense,
  };
}
