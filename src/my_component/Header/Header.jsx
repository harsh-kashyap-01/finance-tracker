
import './Header.css'

function Header({toogleMenu}){
    return(
        <header className='main_header'>

            <div className='header_left_side'>
            <h1><i class="fa-regular fa-credit-card"></i> Finance Tracker</h1>
            </div>
            <div className='header_right_side'>
                <button onClick={toogleMenu}><i class="fa-solid fa-bars-staggered fa-2x"></i></button>
            </div>
        </header>
    );
}

export default Header