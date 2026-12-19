import { useState } from "react";
import { UserPages } from "../util/data/userPages";
import UserNav from "../features/user/user-nav/user-nav";
import SecondarySetup from "../components/secondary-setup/secondary-setup";
import PageHandler from "../features/admin/page-handler/page-handler";

function User() {
    const [page, setPage] = useState(UserPages.USER_MY_PAGE);
    return ( 
        <>
            <SecondarySetup box1={<UserNav page={page} setPage={setPage} />} box2={<PageHandler page={page}/> } />
        </>
     );
}

export default User;