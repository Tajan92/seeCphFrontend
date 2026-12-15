import { BrowserRouter, Routes, Route } from "react-router";
import Frontpage from './pages/frontpage';
import About from './pages/about';
import FindEvents from './pages/findEvents';
import Layout from "./pages/layout/layout";
import Register from "./pages/register";
import LastCall from "./pages/last-call";
import Admin from "./pages/admin";
import ScrollToTop from "./components/scroll-to-top/scroll-to-top";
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
            <Route path="/admin" element={<Admin/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
