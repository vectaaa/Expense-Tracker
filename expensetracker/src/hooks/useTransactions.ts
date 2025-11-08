import { useLocalStorage } from './useLocalStorage';
import type { Transaction } from '../types/transactions';
import { v4 as uuidv4 } from 'uuid';

export function useTransactions() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);

  const addTransaction = (data: Omit<Transaction, 'id'>) => {
    const newTransaction = { id: uuidv4(), ...data };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const clearAll = () => setTransactions([]);

  return { transactions, addTransaction, deleteTransaction, clearAll };
}
