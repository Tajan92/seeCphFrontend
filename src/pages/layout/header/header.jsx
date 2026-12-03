import Logo from "../../../components/logo/logo";
import './header.css'
import TopBanner from "./top-banner/top-banner";
import { Link } from "react-router";
import LoginMaster from "../../../features/login/loginMaster";

function Header() {

    return (  
        <div className="header-box">
            <TopBanner/>
            <nav>
                <div className="header-left"><Logo/></div>
                <div className="header-right">
                    <Link to="/find-events" className="header-links" >last call</Link>
                    <Link to="/find-events" className="header-links" >find events</Link>
                    <Link to="/about" className="header-links" >about</Link>

                        <LoginMaster />
                    
                    <label className="search">
                        <input className="search-input" type="search" placeholder="Search" aria-label="Search" />
                        <svg className="search-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M21.78 20.72L16.16 15.1C17.3512 13.6677 18.0024 11.8629 18 10C18 5.59 14.41 2 10 2C5.59 2 2 5.59 2 10C2 14.41 5.59 18 10 18C11.8629 18.0024 13.6677 17.3512 15.1 16.16L20.72 21.78L21.78 20.72ZM10 16.5C8.27658 16.4984 6.6242 15.8131 5.40556 14.5944C4.18692 13.3758 3.50159 11.7234 3.5 10C3.5 6.415 6.415 3.5 10 3.5C13.585 3.5 16.5 6.415 16.5 10C16.5 13.585 13.585 16.5 10 16.5Z" fill="currentColor"/>
                        </svg>
                    </label>
                </div>
            </nav>
        </div>
    );
}

export default Header

