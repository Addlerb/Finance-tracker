function Summary({ summary }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in">
      <div className="bg-green-100 dark:bg-green-900 p-4 rounded-lg shadow-md text-center">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Income</h3>
        <p className="text-2xl font-bold text-green-600 dark:text-green-400">${summary.income.toFixed(2)}</p>
      </div>
      <div className="bg-red-100 dark:bg-red-900 p-4 rounded-lg shadow-md text-center">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Expenses</h3>
        <p className="text-2xl font-bold text-red-600 dark:text-red-400">${summary.expenses.toFixed(2)}</p>
      </div>
      <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-lg shadow-md text-center">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Balance</h3>
        <p className={`text-2xl font-bold ${summary.balance >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-600 dark:text-red-400'}`}>
          ${summary.balance.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default Summary;