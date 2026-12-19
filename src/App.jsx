import { BrowserRouter, Routes, Route } from "react-router";
import Frontpage from './pages/frontpage';
import About from './pages/about';
import FindEvents from './pages/find-events.jsx';
import Layout from "./layout/layout";
import Register from "./pages/register";
import LastCall from "./pages/last-call";
import Admin from "./pages/admin";
import Organizer from "./pages/organizer";
import User from "./pages/user.jsx";
import ScrollToTop from "./components/scroll-to-top/scroll-to-top";
import PrivateRoutes from "./components/private-routes/private-routes.jsx";
import './App.css'

 
function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop/>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Frontpage />} /> 
            <Route path="/find-events" element={<FindEvents />} />
            <Route path="/about" element={<About />}/>
            <Route path="/register" element={<Register />} />
            <Route path="/last-call" element={<LastCall />} />
            <Route element={<PrivateRoutes role="ADMIN"/>} >
              <Route path="/admin" element={<Admin />} />
            </Route>
            <Route element={<PrivateRoutes role="ORGANIZER" />}>
              <Route path="/organizer" element={<Organizer/>} />
            </Route>
            <Route element={<PrivateRoutes role="ATTENDEE" />}>
              <Route path="/user" element={<User/>} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
