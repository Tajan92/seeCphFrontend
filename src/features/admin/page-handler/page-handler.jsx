import CreateEvent from "../../create-event/create-event";
import EventControl from "../event-control/event-control";
import CreateAdvert from "../../create-advert/create-advert";
import AdvertControl from "../advert-control/advert-control";
import OrganizerControl from "../organizer-control/organizer-control";
import UserControl from "../user-control/user-control";
import { AdminPages } from "../../../util/data/adminPages";

function PageHandler({ page }) {

    const pages = [
        { value: AdminPages.CREATE_EVENT, render: <CreateEvent /> },
        { value: AdminPages.EVENT_CONTROL, render: <EventControl />},
        { value: AdminPages.CREATE_ADVERT, render: <CreateAdvert /> },
        { value: AdminPages.CREATE_ADVERT, render: <AdvertControl />},
        { value: AdminPages.CREATE_ADVERT, render: <OrganizerControl />},
        { value: AdminPages.CREATE_ADVERT, render: <UserControl />}
    ]
    const findPage = pages.find((p) => p.value === page)?.render ?? pages[0].render;

    return findPage;
}

export default PageHandler;