import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function ExpenseChart({ data }) {
  // Aggregate expenses by category
  const aggregatedData = data.reduce((acc, curr) => {
    const existing = acc.find((item) => item.name === curr.category);
    if (existing) {
      existing.value += parseFloat(curr.amount);
    } else {
      acc.push({ name: curr.category, value: parseFloat(curr.amount) });
    }
    return acc;
  }, []);

  if (aggregatedData.length === 0) {
    return (
      <div className="glass p-6 rounded-2xl h-[300px] flex items-center justify-center">
        <p className="text-[var(--text-muted)]">No data available for chart</p>
      </div>
    );
  }

  return (
    <div className="glass p-6 rounded-2xl h-[350px] flex flex-col">
      <h3 className="text-lg font-semibold mb-4">Expenses by Category</h3>
      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={aggregatedData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {aggregatedData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => `$${value.toFixed(2)}`}
              contentStyle={{
                backgroundColor: 'var(--bg-card-solid)',
                borderColor: 'var(--border-color)',
                borderRadius: '8px',
                color: 'var(--text-main)',
              }}
              itemStyle={{ color: 'var(--text-main)' }}
            />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
