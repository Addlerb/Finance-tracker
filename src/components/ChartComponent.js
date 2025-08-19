import { Pie, Line } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, LineElement, CategoryScale, LinearScale, PointElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, LineElement, CategoryScale, LinearScale, PointElement, Title, Tooltip, Legend);

function ChartComponent({ transactions, categories }) {
  const expenseData = categories.map((cat) =>
    transactions
      .filter((t) => t.type === 'expense' && t.category === cat)
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const pieData = {
    labels: categories,
    datasets: [
      {
        data: expenseData,
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FFCD56'],
      },
    ],
  };

  const sortedTransactions = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  const dates = [...new Set(sortedTransactions.map((t) => t.date))];
  const balanceData = [];
  let runningBalance = 0;

  dates.forEach((date) => {
    const dailyIncome = transactions
      .filter((t) => t.date === date && t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const dailyExpense = transactions
      .filter((t) => t.date === date && t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    runningBalance += dailyIncome - dailyExpense;
    balanceData.push(runningBalance);
  });

  const lineData = {
    labels: dates,
    datasets: [
      {
        label: 'Balance Over Time',
        data: balanceData,
        borderColor: '#36A2EB',
        fill: false,
      },
    ],
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md animate-fade-in">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Spending Analysis</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">Expenses by Category</h3>
          <Pie data={pieData} options={{ responsive: true }} />
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">Balance Trend</h3>
          <Line data={lineData} options={{ responsive: true, scales: { x: { title: { display: true, text: 'Date' } } } }} />
        </div>
      </div>
    </div>
  );
}

export default ChartComponent;