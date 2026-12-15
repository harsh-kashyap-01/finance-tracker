
import { useState } from 'react';
import './Transaction.css'

function TransactionPage(){

const [createTransaction,setCreateTransaction] = useState(false);

const showTransaction = () => {
    setCreateTransaction(!createTransaction)
}

    return(
        <section className="transaction_contanier">
            <header className='transaction_page_header'>
            <button onClick={showTransaction}><i class="fa-solid fa-plus-minus"></i> Create Transaction</button>
            </header>

        {createTransaction ? <div className='create_transaction'>
                <h1>Create Transaction</h1>
                <div className='top'>
                    <input type="number" name="transaction_amount" placeholder='transaction_amount' id=""/>
                <select name="" id="">
                    <option value="Income">Income</option>
                    <option value="Expanse">Expanse</option>
                </select>
                </div>
                <div className='bottom'>
                    <h1>from</h1>
                    <input type="text" name="transaction_from" id="" placeholder='person/account'/>
                    <h1>to</h1>
                    <input type="text" name="transaction_to" id="" placeholder='person/account'/>
                </div>
                <button>SAVE</button>
            </div>: null}

            

        </section>
    );
}

export default TransactionPage