import { useState, useEffect } from 'react';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Summary from './components/Summary';
import ChartComponent from './components/ChartComponent';
import Filter from './components/Filter';
import { v4 as uuidv4 } from 'uuid';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState({ category: 'all', startDate: '', endDate: '' });
  const [theme, setTheme] = useState('light');
  const [budget, setBudget] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  const [categories, setCategories] = useState(['Groceries', 'Utilities', 'Rent', 'Salary', 'Entertainment', 'Other']);
  const [newCategory, setNewCategory] = useState('');

  useEffect(() => {
    const savedTransactions = JSON.parse(localStorage.getItem('transactions')) || [];
    setTransactions(savedTransactions);
  }, []);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
    const expenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    if (budget > 0 && expenses > budget) {
      setShowAlert(true);
    } else {
      setShowAlert(false);
    }
  }, [transactions, budget]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const addTransaction = (transaction) => {
    setTransactions([
      ...transactions,
      { id: uuidv4(), ...transaction, amount: parseFloat(transaction.amount), date: transaction.date || new Date().toISOString().split('T')[0] },
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const editTransaction = (id, updatedTransaction) => {
    setTransactions(
      transactions.map((t) =>
        t.id === id ? { ...t, ...updatedTransaction, amount: parseFloat(updatedTransaction.amount) } : t
      )
    );
  };

  const addCategory = (e) => {
    e.preventDefault();
    if (newCategory && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      setNewCategory('');
    }
  };

  const filteredTransactions = transactions.filter((t) => {
    const matchesCategory = filter.category === 'all' || t.category === filter.category;
    const matchesDate =
      (!filter.startDate || t.date >= filter.startDate) &&
      (!filter.endDate || t.date <= filter.endDate);
    return matchesCategory && matchesDate;
  });

  const summary = {
    income: transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),
    expenses: transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),
  };
  summary.balance = summary.income - summary.expenses;

  return (
    <div className={`min-h-screen flex justify-center ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100'}`}>
      <div className="container mx-auto p-4 max-w-6xl bg-white dark:bg-gray-800 bg-opacity-90 dark:bg-opacity-90 rounded-lg shadow-lg mt-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-center animate-fade-in text-indigo-700 dark:text-indigo-300">
            Personal Finance Tracker
          </h1>
          <button
            onClick={toggleTheme}
            className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>
        {showAlert && (
          <div className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 p-4 rounded-lg mb-6 animate-fade-in">
            Warning: Expenses (${summary.expenses.toFixed(2)}) exceed budget (${budget.toFixed(2)})!
          </div>
        )}
        <div className="mb-6">
          <label className="text-lg font-semibold text-gray-800 dark:text-gray-200">
            Set Monthly Budget:
            <input
              type="number"
              value={budget}
              onChange={(e) => setBudget(parseFloat(e.target.value) || 0)}
              className="ml-2 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
              placeholder="Enter budget"
            />
          </label>
        </div>
        <div className="mb-6">
          <form onSubmit={addCategory} className="flex gap-4">
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="Add new category"
              className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
            />
            <button
              type="submit"
              className="bg-blue-500 dark:bg-blue-700 text-white p-2 rounded hover:bg-blue-600 dark:hover:bg-blue-800 transition"
            >
              Add Category
            </button>
          </form>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <Summary summary={summary} />
            <TransactionForm addTransaction={addTransaction} categories={categories} />
            <Filter filter={filter} setFilter={setFilter} transactions={transactions} categories={categories} />
          </div>
          <ChartComponent transactions={filteredTransactions} categories={categories} />
        </div>
        <TransactionList
          transactions={filteredTransactions}
          deleteTransaction={deleteTransaction}
          editTransaction={editTransaction}
        />
      </div>
    </div>
  );
}

export default App;