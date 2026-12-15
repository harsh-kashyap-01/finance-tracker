
import './RightMenu.css'
function RightMenu(){
    return(
        <aside className='right_menu'>
            <button><i class="fa-solid fa-house-chimney"></i> Dashboard</button>
            <button><i class="fa-solid fa-right-left"></i> Transaction</button>
            <button><i class="fa-regular fa-credit-card"></i> Credit</button>
            <button><i class="fa-solid fa-piggy-bank"></i> Saving</button>
            <button><i class="fa-regular fa-square-plus"></i> Add Account</button>
        </aside>
    );
}

export default RightMenu