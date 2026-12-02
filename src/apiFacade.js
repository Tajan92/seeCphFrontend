
import { fetchData } from "./util/fetch"

function handleHttpErrors(res) {
if (!res.ok) {
  return Promise.reject({ status: res.status, fullError: res.json() })
}
return res.json()
}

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
    const URL = "https://seecph.theisrud.dk/api/v1/login";
    return fetchData(URL, data => setToken(data.token), "POST", {email: email, password: password})
}
 


const facade = {
    setToken,
    getToken,
    loggedIn,
    login,
    logout,
    fetchData
}

export default facade;