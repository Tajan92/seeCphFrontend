import { useState, useEffect } from "react"
import { Link } from "react-router";
import "./login.css"
function LogIn({ login }) {
    const init = { username: "", password: "" };
    const [loginCredentials, setLoginCredentials] = useState(init);
    const [errorMessage, setErrorMessage] = useState("");
    const [showLoginBox, setLoginBox] = useState(false);

    const performLogin = (evt) => {
    evt.preventDefault();
    setErrorMessage("");                                   
    login(loginCredentials.username, loginCredentials.password)
        .then(() => {
            setLoginBox(false);
            setLoginCredentials(init);
        })
        .catch(err => setErrorMessage(err.error ?? "Login failed"));
    };
    
    const onChange = (evt) => { setLoginCredentials({ ...loginCredentials,[evt.target.id]: evt.target.value })}

    const loginBoxOnOff = () => setLoginBox(!showLoginBox);

    const clearErrorMessages = () => setErrorMessage("");

    return (

    <div className={showLoginBox ? "login-wrapper open" : "login-wrapper"}>
    <Link to="#" className="header-links login-tab" onClick={e => { e.preventDefault(); loginBoxOnOff(); clearErrorMessages() }}>
        login
    </Link>

    <div className="login-box">
        <form onSubmit={performLogin}>
            <div className="input-boxes">
                <input className="login-email" type="email" placeholder="Email" id="username" onChange={onChange} value={loginCredentials.username} />
                <input className="login-password" type="password" placeholder="Password" id="password" onChange={onChange} value={loginCredentials.password} />
            </div>
                {errorMessage && <p className="login-error" role="alert">{errorMessage}</p>}
                <div className="register-login-box">
                        <Link onClick={() => { loginBoxOnOff(); clearErrorMessages() }} to="/register" className="register-link">No account? Sign up!</Link>
                <button className="login-button" type="submit">Login</button>
            </div>
        </form>
    </div>
</div>
    )
    
}
export default LogIn
