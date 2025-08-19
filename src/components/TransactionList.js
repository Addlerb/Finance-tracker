import TransactionItem from './TransactionItem';

function TransactionList({ transactions, deleteTransaction, editTransaction }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-4">Transactions</h2>
      {transactions.length === 0 ? (
        <p className="text-gray-500">No transactions yet.</p>
      ) : (
        <div className="space-y-2">
          {transactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              deleteTransaction={deleteTransaction}
              editTransaction={editTransaction}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TransactionList;