import { Navigate, Outlet } from "react-router";
import facade from "../../util/api/apiFacade.js";

const PrivateRoutes = ({ role }) => {
    const userRole = facade.getRole();

    if (!userRole) return <Navigate to="/" replace />;          
    if (role && userRole !== role) return <Navigate to="/" replace />;  
    return <Outlet />;
};

export default PrivateRoutes;