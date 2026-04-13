import { useEffect, useState } from 'react';
import api from './api';

interface Transaction {
  id: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  createdAt: string;
}

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, totalSavings: 0 });
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState<'INCOME' | 'EXPENSE'>('EXPENSE');

  const fetchSummary = async () => {
    try {
      const { data } = await api.get('/transactions/summary');
      setSummary({ totalIncome: data.totalIncome, totalExpense: data.totalExpense, totalSavings: data.totalSavings });
      setTransactions(data.transactions);
    } catch (error) {
      console.error("Failed to fetch data");
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const handleAddTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/transactions', { amount, category, type });
      setAmount('');
      setCategory('');
      fetchSummary();
    } catch (error) {
      alert("Failed to add transaction");
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }

  if (!summary) {
    return <div>Loading your wealth data...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Wealth Tracker</h1>
        <button onClick={logout} className="text-red-500 hover:underline">Logout</button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-6 rounded shadow text-center">
          <h3 className="text-gray-500">Total Income</h3>
          <p className="text-2xl font-bold text-green-600">${summary?.totalIncome?.toFixed(2) || "0.00"}</p>
        </div>
        <div className="bg-white p-6 rounded shadow text-center">
          <h3 className="text-gray-500">Total Expenses</h3>
          <p className="text-2xl font-bold text-red-600">${summary?.totalExpense?.toFixed(2) || "0.00"}</p>
        </div>
        <div className="bg-white p-6 rounded shadow text-center border-b-4 border-blue-500">
          <h3 className="text-gray-500">Total Savings</h3>
          <p className="text-2xl font-bold text-blue-600">${summary?.totalSavings?.toFixed(2) || "0.00"}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow mb-8">
        <h2 className="text-xl font-bold mb-4">Add Transaction</h2>
        <form onSubmit={handleAddTransaction} className="flex gap-4">
          <input type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} required className="border p-2 rounded w-full" />
          <input type="text" placeholder="Category (e.g. Salary, Food)" value={category} onChange={e => setCategory(e.target.value)} required className="border p-2 rounded w-full" />
          <select value={type} onChange={e => setType(e.target.value as 'INCOME' | 'EXPENSE')} className="border p-2 rounded">
            <option value="EXPENSE">Expense</option>
            <option value="INCOME">Income</option>
          </select>
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Add</button>
        </form>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Recent Transactions</h2>
        <ul>
          {transactions.map((tx) => (
            <li key={tx.id} className="flex justify-between border-b py-3 last:border-0">
              <div>
                <p className="font-semibold">{tx.category}</p>
                <p className="text-sm text-gray-500">{new Date(tx.createdAt).toLocaleDateString()}</p>
              </div>
              <p className={`font-bold ${tx.type === 'INCOME' ? 'text-green-600' : 'text-red-600'}`}>
                {tx.type === 'INCOME' ? '+' : '-'}${tx.amount}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}