import React from 'react'
import { Outlet,useLocation} from 'react-router-dom'
import Navbar from '../components/Navbar'

function Layout() {
    const location=useLocation();

    //hides navbar for logina nd register
    const hideNavbarRoutes=["/login","/register"];
    const shouldHideNavbar=hideNavbarRoutes.includes(location.pathname);

  return (
    <div>
        {!shouldHideNavbar && <Navbar/>}
        <Outlet/>
    </div>
  );
}

export default Layout;