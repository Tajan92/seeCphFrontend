import { useState } from "react";
import { UserPages } from "../util/data/userPages";
import SecondarySetup from "../components/secondary-setup/secondary-setup";
import OrganizerNav from "../features/organizer/organizer-nav/organizer-nav";
import PageHandler from "../features/admin/page-handler/page-handler";

function Organizer() {
   const [page, setPage] = useState(UserPages.CREATE_EVENT);
    return ( 
        <>
            <SecondarySetup box1={<OrganizerNav page={page} setPage={setPage} />} box2={<PageHandler page={page}/> } />
        </>
     );
}

export default Organizer;