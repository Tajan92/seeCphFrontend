import { useState } from "react";
import facade from "../../util/api/apiFacade.js";
import LogIn from "./login.jsx";
import { Link } from "react-router";

function LoginMaster({setRole}) {
    const [loggedIn, setLoggedIn] = useState(facade.loggedIn());

    const logout = () => {
        facade.logout();
        setLoggedIn(false);
        setRole(null);
    };

    const login = (email, password) => {
        return facade.login(email, password)
            .then(() => {
                setLoggedIn(true);
                setRole(facade.getRole());
            });
    };

    return (
        <>
            {!loggedIn ? (
                <LogIn login={login} />
            ) : (
                <Link to="#" type="button" className="header-links" onClick={e => { e.preventDefault(); logout(); }}>
                    Logout
                </Link>
            )}
        </>
    );
}

export default LoginMaster;