import Logo from "../../components/logo/logo.jsx";
import './header.css'
import TopBanner from "./top-banner/top-banner.jsx";
import { Link } from "react-router";
import LoginMaster from "../../features/login/login-master.jsx";
import facade from "../../util/api/apiFacade.js";

function Header({ role, setRole }) {

    return (  
        <div className="header-box">
            <TopBanner/>
            <nav>
                <div className="header-left"><Logo/></div>
                <div className="header-right">
                    {role === "ADMIN" && <Link to="/admin" className="header-links" >admin</Link>}
                    {role === "ORGANIZER" && <Link to="/organizer" className="header-links" > | {facade.getOrganizerName()} |</Link>}
                    {role === "ATTENDEE" && <Link to="/user" className="header-links" >my page</Link>}
                    <Link to="/last-call" className="header-links" >last call</Link>
                    <Link to="/find-events" className="header-links" >find events</Link>
                    <Link to="/about" className="header-links" >about</Link>
                    <LoginMaster setRole={setRole} />
                </div>
            </nav>
        </div>
    );
}

export default Header

