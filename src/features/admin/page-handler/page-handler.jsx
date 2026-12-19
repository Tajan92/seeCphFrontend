import CreateEvent from "../../create-event/create-event";
import EventControl from "../event-control/event-control";
import CreateAdvert from "../../create-advert/create-advert";
import AdvertControl from "../advert-control/advert-control";
import OrganizerControl from "../organizer-control/organizer-control";
import UserControl from "../user-control/user-control";
import { UserPages } from "../../../util/data/userPages.js";
import StarredEvents from "../../user/user-nav/starred-events/starred-events.jsx";

function PageHandler({ page }) {

    const pages = [
    { value: UserPages.CREATE_EVENT, render: <CreateEvent /> },
    { value: UserPages.EVENT_CONTROL, render: <EventControl /> },
    { value: UserPages.CREATE_ADVERT, render: <CreateAdvert /> },
    { value: UserPages.ADVERT_CONTROL, render: <AdvertControl /> },
    { value: UserPages.ORGANIZER_CONTROL, render: <OrganizerControl /> },
    { value: UserPages.USER_CONTROL, render: <UserControl /> },
    { value: UserPages.USER_MY_PAGE, render: <StarredEvents/>},
];
    const findPage = pages.find((p) => p.value === page)?.render ?? pages[0].render;

    return findPage;
}

export default PageHandler;