import { useState } from 'react';
import './CreateAccount.css';

function CreateAccount() {
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [balance, setBalance] = useState('');
  const [alert, setAlert] = useState('');

  const createAccount = () => {
    // .trim() removes accidental spaces like "   "
    if (name.trim() === '' || type.trim() === '' || balance === '') {
      setAlert('Please fill all sections!');
      return; // Stops the function here
    }

    // Clear any old error message
    setAlert('');

    // Your new account object is ready!
    const newAccount = {
      id: crypto.randomUUID(),
      name: name.trim(),
      type: type.trim(),
      balance: Number(balance),
    };

    console.log('Account Created:', newAccount);

    // Optional: Clear inputs after saving
    setName('');
    setType('');
    setBalance('');
  };

  return (
    <div className="container">
      <h1>Create Account</h1>
      <input
        type="text"
        placeholder="Account Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Account Type"
        value={type}
        onChange={(e) => setType(e.target.value)}
      />
      <input
        type="number"
        placeholder="Account Balance"
        value={balance}
        onChange={(e) => setBalance(e.target.value)}
      />
      <p style={{ color: 'red' }}>{alert}</p>
      <button onClick={createAccount}>SAVE</button>
    </div>
  );
}

export default CreateAccount;
