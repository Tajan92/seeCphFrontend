import { toYearMonthDay } from "./dates";

export function UrlBuilder({ startDate, endDate, category, area, page, pageSize }) {
    const params = new URLSearchParams();

    if (startDate) params.set("startDate", toYearMonthDay(startDate));
    if (endDate) params.set("endDate", toYearMonthDay(endDate))
    if (category) params.set("mainCategory", category);
    if (area) params.set("area", area);
    if (page) params.set("page", page);
    if (pageSize) params.set("pageSize");
 
    const query = params.toString();
    return query ? `/events?${query}` : "/events";
}