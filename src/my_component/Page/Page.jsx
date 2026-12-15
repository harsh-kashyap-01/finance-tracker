import './Page.css';
import Transaction from './Transaction/TransactionPage.jsx';
import Dashboard from './Dashboard/Dashboard.jsx';

function Page({ activePage, accounts, setAccounts, transactions, setTransactions }) {
  return (
    <main className="page">
      {activePage === 'dashboard' && (
        <Dashboard accounts={accounts} transactions={transactions} />
      )}

      {activePage === 'transaction' && (
        <Transaction
          accounts={accounts}
          setAccounts={setAccounts}
          transactions={transactions}
          setTransactions={setTransactions}
        />
      )}

      {activePage === 'credit' && (
        <div className="placeholder_page">
          <h2>Credit Cards & Loans</h2>
        </div>
      )}

      {activePage === 'saving' && (
        <div className="placeholder_page">
          <h2>Savings Goals</h2>
        </div>
      )}
    </main>
  );
}

export default Page;
