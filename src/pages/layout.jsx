import { Outlet } from "react-router";
import Footer from "../components/footer/footer";
import Header from "../components/header/header";

function Layout() {
    return ( 
        <div className="app-layout">
            <Header />
            <main className="main-layout">
                <Outlet />
            </main>
            <Footer/>
        </div>
     );
}

export default Layout;
