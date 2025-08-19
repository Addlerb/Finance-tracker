import { useState } from 'react';

function TransactionItem({ transaction, deleteTransaction, editTransaction }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...transaction });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    editTransaction(transaction.id, formData);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex justify-between items-center animate-fade-in">
      {isEditing ? (
        <div className="flex gap-4 w-full">
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className="p-2 border rounded w-1/4 dark:bg-gray-700 dark:text-gray-200"
          />
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="p-2 border rounded w-1/4 dark:bg-gray-700 dark:text-gray-200"
          />
          <select name="category" value={formData.category} onChange={handleChange} className="p-2 border rounded dark:bg-gray-700 dark:text-gray-200">
            {['Groceries', 'Utilities', 'Rent', 'Salary', 'Entertainment', 'Other'].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="p-2 border rounded dark:bg-gray-700 dark:text-gray-200"
          />
          <button onClick={handleSave} className="bg-green-500 dark:bg-green-700 text-white p-2 rounded hover:bg-green-600 dark:hover:bg-green-800">
            Save
          </button>
        </div>
      ) : (
        <>
          <div>
            <p className="font-semibold text-gray-800 dark:text-gray-200">{transaction.description}</p>
            <p className={`text-sm ${transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              ${transaction.amount.toFixed(2)} ({transaction.type})
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.category} | {transaction.date}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleEdit}
              className="bg-yellow-500 dark:bg-yellow-700 text-white p-2 rounded hover:bg-yellow-600 dark:hover:bg-yellow-800"
            >
              Edit
            </button>
            <button
              onClick={() => deleteTransaction(transaction.id)}
              className="bg-red-500 dark:bg-red-700 text-white p-2 rounded hover:bg-red-600 dark:hover:bg-red-800"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TransactionItem;