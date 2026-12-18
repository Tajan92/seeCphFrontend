import { Outlet } from "react-router";
import Footer from "./footer/footer.jsx";
import Header from "./header/header.jsx";
import { useState } from "react";
import facade from "../util/api/apiFacade.js";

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
