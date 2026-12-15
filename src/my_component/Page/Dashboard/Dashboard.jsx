import './Dashboard.css';

function Dashboard({ accounts = [], transactions = [] }) {
  // Calculate financial totals
  const netWorth = accounts.reduce((sum, acc) => sum + Number(acc.balance), 0);

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  return (
    <div className="dashboard_container">
      {/* Top 3 Financial Metrics */}
      <div className="summary_cards">
        <div className="summary_card net_worth_card">
          <span className="card_label">Net Worth</span>
          <h2 className="card_amount">₹{netWorth.toLocaleString('en-IN')}</h2>
        </div>

        <div className="summary_card">
          <span className="card_label">Total Income</span>
          <h2 className="card_amount income_text">
            +₹{totalIncome.toLocaleString('en-IN')}
          </h2>
        </div>

        <div className="summary_card">
          <span className="card_label">Total Expenses</span>
          <h2 className="card_amount expense_text">
            -₹{totalExpense.toLocaleString('en-IN')}
          </h2>
        </div>
      </div>

      {/* Bottom Data Split: Accounts & Recent Transactions */}
      <div className="dashboard_grid">
        {/* Accounts Overview */}
        <div className="dashboard_section">
          <h3>Accounts</h3>
          {accounts.length === 0 ? (
            <p className="empty_msg">No accounts added yet.</p>
          ) : (
            <div className="data_list">
              {accounts.map((acc) => (
                <div key={acc.id} className="data_item">
                  <div>
                    <p className="item_title">{acc.name}</p>
                    <span className="item_sub">{acc.type}</span>
                  </div>
                  <p className="item_amount">
                    ₹{Number(acc.balance).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Transactions Overview */}
        <div className="dashboard_section">
          <h3>Recent Activity</h3>
          {transactions.length === 0 ? (
            <p className="empty_msg">No transactions recorded yet.</p>
          ) : (
            <div className="data_list">
              {transactions.slice(0, 5).map((tx) => (
                <div key={tx.id} className="data_item">
                  <div>
                    <p className="item_title">{tx.title || tx.category}</p>
                    <span className="item_sub">{tx.accountName}</span>
                  </div>
                  <p
                    className={`item_amount ${
                      tx.type === 'income' ? 'income_text' : 'expense_text'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}₹
                    {Number(tx.amount).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
