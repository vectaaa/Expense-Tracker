import React from 'react';
import type { Transaction } from '../types/transactions';

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<Props> = ({ transactions, onDelete }) => (
  <div className="space-y-3">
    {transactions.map(t => (
      <div key={t.id} className="flex justify-between items-center bg-gray-100 p-3 rounded-lg">
        <div>
          <h4 className="font-semibold">{t.title}</h4>
          <p className="text-sm text-gray-500">{t.date} | {t.category}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className={t.type === 'income' ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
            {t.type === 'income' ? '+' : '-'}₦{t.amount.toLocaleString()}
          </span>
          <button onClick={() => onDelete(t.id)} className="text-gray-500 hover:text-red-600">✕</button>
        </div>
      </div>
    ))}
  </div>
);

export default TransactionList;
