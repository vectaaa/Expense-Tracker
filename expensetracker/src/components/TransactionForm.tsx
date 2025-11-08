import React, { useState } from 'react';
import type { TransactionType } from '../types/transactions';

interface Props {
  onAdd: (data: {
    title: string;
    amount: number;
    date: string;
    type: TransactionType;
    category: string;
    notes?: string;
  }) => void;
}

const TransactionForm: React.FC<Props> = ({ onAdd }) => {
  const [form, setForm] = useState({
    title: '',
    amount: '',
    date: '',
    type: 'expense',
    category: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.amount || !form.date || !form.category) return;

    onAdd({
      title: form.title,
      amount: Number(form.amount),
      date: form.date,
      type: form.type as TransactionType,
      category: form.category,
      notes: form.notes,
    });

    setForm({ title: '', amount: '', date: '', type: 'expense', category: '', notes: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 bg-white shadow p-4 rounded-xl">
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="p-2 border rounded" />
      <input name="amount" type="number" value={form.amount} onChange={handleChange} placeholder="Amount" className="p-2 border rounded" />
      <input name="date" type="date" value={form.date} onChange={handleChange} className="p-2 border rounded" />
      <select name="type" value={form.type} onChange={handleChange} className="p-2 border rounded">
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="p-2 border rounded" />
      <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notes (optional)" className="p-2 border rounded" />
      <button type="submit" className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
        Add Transaction
      </button>
    </form>
  );
};

export default TransactionForm;
