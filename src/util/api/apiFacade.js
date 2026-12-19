
import { fetchData } from "./fetch.js"

const setToken = (token) => {
    localStorage.setItem('jwtToken', token)
  }
const getToken = () => {
  return localStorage.getItem('jwtToken')
}
const loggedIn = () => {
  const loggedIn = getToken() != null;
  return loggedIn;
}
const logout = () => {
    localStorage.removeItem("jwtToken");
}

const login = (email, password) => { 
    const URL = "/login";
    return fetchData(URL, data => setToken(data.token), "POST", {email: email, password: password})
}

const getRole = () => {
    const token = getToken();
    if (!token) return null;

    try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.role ?? null;
    } catch {
        return null;                               
    }
};

const getOrganizerName = () => {
    const token = getToken();
    if (!token) return null;

    try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.organizerName ?? null;
    } catch {
        return null;
    }
}

const facade = {
    setToken,
    getToken,
    loggedIn,
    login,
    logout,
    fetchData,
    getRole,
    getOrganizerName,
}

export default facade;