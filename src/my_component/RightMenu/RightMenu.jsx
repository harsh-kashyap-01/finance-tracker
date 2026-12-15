import './RightMenu.css';

function RightMenu({
  toggleAcccount,
  toggleCredit,
  toggleDashboard,
  toggleTransaction,
  toggleSaving,
}) {
  return (
    <aside className="right_menu">
      <button onClick={toggleDashboard}>
        <i className="fa-solid fa-house-chimney"></i> Dashboard
      </button>
      <button onClick={toggleTransaction}>
        <i className="fa-solid fa-right-left"></i> Transaction
      </button>
      <button onClick={toggleCredit}>
        <i className="fa-regular fa-credit-card"></i> Credit
      </button>
      <button onClick={toggleSaving}>
        <i className="fa-solid fa-piggy-bank"></i> Saving
      </button>
      <button onClick={toggleAcccount}>
        <i className="fa-regular fa-square-plus"></i> Add Account
      </button>
    </aside>
  );
}

export default RightMenu;
