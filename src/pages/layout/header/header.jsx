import Logo from "../../../components/logo/logo";
import './header.css'
import TopBanner from "./top-banner/top-banner";
import { Link } from "react-router";
import LoginMaster from "../../../features/login/loginMaster";
// import SearchInput from "../../../components/search-input/search-input";

function Header() {

    return (  
        <div className="header-box">
            <TopBanner/>
            <nav>
                <div className="header-left"><Logo/></div>
                <div className="header-right">
                    <Link to="/last-call" className="header-links" >last call</Link>
                    <Link to="/find-events" className="header-links" >find events</Link>
                    <Link to="/about" className="header-links" >about</Link>
                    <LoginMaster />
                    {/* <SearchInput/> */}
                </div>
            </nav>
        </div>
    );
}

export default Header

