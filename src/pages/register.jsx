import SecondarySetup from "../components/secondary-setup/secondary-setup";
import RegisterNav from "../features/register/register-nav/register-nav";
import RegisterHandler from "../features/register/register-handler/register-handler";
import { RegisterPages } from "../util/data/registerPages";
import { useState } from "react";

function Register() {
    const [page, setPage] = useState(RegisterPages.REGISTER_USER);
    return ( 
        <>
            <SecondarySetup box1={<RegisterNav page={page} setPage={setPage} />} box2={<RegisterHandler page={page}/> } /> 
        </>
     );
}

export default Register;