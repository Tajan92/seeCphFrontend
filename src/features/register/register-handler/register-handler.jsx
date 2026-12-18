import { RegisterPages } from "../../../util/data/registerPages";
import RegisterUser from "../register-user/register-user";
import RegisterOrganizer from "../register-organizer/register-organizer";

function RegisterHandler({page}) {
    
    const pages = [
        { value: RegisterPages.REGISTER_USER, render: <RegisterUser /> },
        { value: RegisterPages.REGISTER_ORGANIZER, render: <RegisterOrganizer/> }
    ]
    
    const findPage = pages.find((p) => p.value === page)?.render ?? pages[0].render;

    return findPage;
}

export default RegisterHandler;