import { saveAs } from 'file-saver';
import { useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';

function Filter({ filter, setFilter, transactions, categories, setTransactions }) {
  const allCategories = ['all', ...categories];
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilter({ ...filter, [name]: value });
  };

  const exportToCSV = () => {
    const csv = [
      'ID,Date,Description,Amount,Category,Type',
      ...transactions.map((t) =>
        `${t.id},${t.date},${t.description},${t.amount},${t.category},${t.type}`
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    saveAs(blob, 'transactions.csv');
  };

  const importFromCSV = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      const rows = text.split('\n').slice(1); // Skip header
      const importedTransactions = rows
        .filter((row) => row.trim())
        .map((row) => {
          const [id, date, description, amount, category, type] = row.split(',');
          return {
            id: id || uuidv4(),
            date: date || new Date().toISOString().split('T')[0],
            description: description || '',
            amount: parseFloat(amount) || 0,
            category: categories.includes(category) ? category : 'Other',
            type: ['income', 'expense'].includes(type) ? type : 'expense',
          };
        });
      setTransactions([...transactions, ...importedTransactions]);
    };
    reader.readAsText(file);
    fileInputRef.current.value = ''; // Reset input
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md animate-fade-in">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Filter Transactions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <select
          name="category"
          value={filter.category}
          onChange={handleChange}
          className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
        >
          {allCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat}
            </option>
          ))}
        </select>
        <input
          type="date"
          name="startDate"
          value={filter.startDate}
          onChange={handleChange}
          className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
        />
        <input
          type="date"
          name="endDate"
          value={filter.endDate}
          onChange={handleChange}
          className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
        />
      </div>
      <div className="mt-4 flex gap-4">
        <button
          onClick={exportToCSV}
          className="bg-blue-500 dark:bg-blue-700 text-white p-2 rounded hover:bg-blue-600 dark:hover:bg-blue-800 transition"
        >
          Export to CSV
        </button>
        <label className="bg-green-500 dark:bg-green-700 text-white p-2 rounded hover:bg-green-600 dark:hover:bg-green-800 transition cursor-pointer">
          Import CSV
          <input
            type="file"
            accept=".csv"
            onChange={importFromCSV}
            className="hidden"
            ref={fileInputRef}
          />
        </label>
      </div>
    </div>
  );
}

export default Filter;