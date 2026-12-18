import SecondarySetup from "../components/secondary-setup/secondary-setup";
import AdminLeft from "../features/admin/admin-nav/admin-left";
import PageHandler from "../features/admin/page-handler/page-handler";
import { useState } from "react";
import { AdminPages } from "../util/data/adminPages";

function Admin() {
    const [page, setPage] = useState(AdminPages.CREATE_EVENT);
    return ( 
        <>
            <SecondarySetup box1={<AdminLeft page={page} setPage={setPage} />} box2={<PageHandler page={page}/> } />
        </>
     );
}

export default Admin;