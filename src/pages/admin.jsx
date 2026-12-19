import SecondarySetup from "../components/secondary-setup/secondary-setup";
import AdminNav from "../features/admin/admin-nav/admin-nav.jsx";
import PageHandler from "../features/admin/page-handler/page-handler";
import { useState } from "react";
import { UserPages } from "../util/data/userPages.js";

function Admin() {
    const [page, setPage] = useState(UserPages.CREATE_EVENT);
    return ( 
        <>
            <SecondarySetup box1={<AdminNav page={page} setPage={setPage} />} box2={<PageHandler page={page}/> } />
        </>
     );
}

export default Admin;