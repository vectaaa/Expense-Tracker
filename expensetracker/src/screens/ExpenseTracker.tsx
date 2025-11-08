import React from 'react';
import { useTransactions } from '../hooks/useTransactions';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';

const ExpenseTracker: React.FC = () => {
  const { transactions, addTransaction, deleteTransaction } = useTransactions();

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold text-center">My Expense Tracker</h1>

      <div className="flex justify-between bg-gray-100 p-3 rounded-lg">
        <p className="text-green-600 font-semibold">Income: ₦{totalIncome.toLocaleString()}</p>
        <p className="text-red-600 font-semibold">Expense: ₦{totalExpense.toLocaleString()}</p>
      </div>

      <TransactionForm onAdd={addTransaction} />
      <TransactionList transactions={transactions} onDelete={deleteTransaction} />
    </div>
  );
};

export default ExpenseTracker;
