
import './Menu.css'
function Menu({theme, profile, setting, about}){
    return(
        <aside className='menu'>
            <button onClick={profile}>Profile</button>
            <button onClick={theme}>Theme</button>
            <button onClick={setting}>Setting</button>
            <button onClick={about}>About</button>
        </aside>
    );
}

export default Menu