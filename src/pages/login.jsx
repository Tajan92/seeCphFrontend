import { useState } from "react";
import facade from "../apiFacade.js";
import LoggedIn from "../components/login/loggedInn";
import LogIn from "../components/login/login";

function Login() {
    const [loggedIn, setLoggedIn] = useState(false);
    const logout = () => { 
        facade.logout()
        setLoggedIn(false);
     } 

    const login = (user, pass) => {
      facade.login(user, pass, setLoggedIn(true));
    } 
    
    return ( 
        <>
            {!loggedIn ? (<LogIn login={login} />) :
                (<div>
                    <LoggedIn loggedIn={loggedIn} />
                    <button onClick={logout}>Logout</button>
                </div>)}
        </>
     );
}

export default Login;