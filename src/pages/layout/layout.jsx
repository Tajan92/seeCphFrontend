import { Outlet } from "react-router";
import Footer from "./footer/footer";
import Header from "./header/header";
import { useState } from "react";
import facade from "../../apiFacade";

function Layout() {
        const [role, setRole] = useState(facade.getRole())

    return ( 
        <div className="app-layout">
            <Header role={role} setRole={setRole} />
            <main className="main-layout">
                <Outlet />
            </main>
            <Footer/>
        </div>
     );
}

export default Layout;
