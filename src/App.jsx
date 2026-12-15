
import { useEffect, useState } from 'react';
import './App.css'
import Header from './my_component/Header/Header.jsx'
import Menu from './my_component/Menu/Menu.jsx'
import RightMenu from './my_component/RightMenu/RightMenu.jsx'


function App() {
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return(
  <>
  <Header toogleMenu={()=>setMenu(pre=>!pre)}/>
  { menu ? <Menu theme={()=>setTheme((prev)=>(prev === 'light' ? 'dark' : 'light'))}/> : null}
  <RightMenu/>

  </>
  );
}

export default App
