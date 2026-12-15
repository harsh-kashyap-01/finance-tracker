import { useEffect, useState } from 'react';
import './App.css';
import Header from './my_component/Header/Header.jsx';
import Menu from './my_component/Menu/Menu.jsx';
import RightMenu from './my_component/RightMenu/RightMenu.jsx';
import CreateAccount from './my_component/CreateAccount/CreateAccount.jsx';
import Page from './my_component/Page/Page.jsx';

function App() {
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState('light');
  
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const [account, setAccount] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');

  // Central app data
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  return (
    <>
      <Header toogleMenu={() => setMenu((pre) => !pre)} />
      
      {menu ? (
        <Menu
          theme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        />
      ) : null}

      {/* Fixed: Changed setPage -> setActivePage */}
      <RightMenu
        toggleAcccount={() => setAccount((prev) => !prev)}
        toggleDashboard={() => setActivePage('dashboard')}
        toggleTransaction={() => setActivePage('transaction')}
        toggleCredit={() => setActivePage('credit')}
      />

      {/* Pass setAccounts & close modal when done */}
      {account ? (
        <CreateAccount
          setAccounts={setAccounts}
          closeModal={() => setAccount(false)}
        />
      ) : null}

      {/* Pass activePage and your central data down to Page */}
      <Page
        activePage={activePage}
        accounts={accounts}
        transactions={transactions}
        setTransactions={setTransactions}
      />
    </>
  );
}

export default App;
