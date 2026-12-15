import CreateEvent from "../../create-event/create-event";
import CreateAdvert from "../../create-advert/create-advert";
import { AdminPages } from "../../../util/data/adminPages";

function PageHandler({page}) {

    const pages = [
        { value: AdminPages.CREATE_EVENT, render: <CreateEvent /> },
        { value: AdminPages.CREATE_ADVERT, render: <CreateAdvert />}
    ]
    const findPage = pages.find((p) => p.value === page)?.render ?? pages[0].render;

    return findPage;
}

export default PageHandler;