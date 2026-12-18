import { toYearMonthDay } from "../dates.js";

export function UrlBuilder({ startDate, endDate, category, area, page, search, mainCategory }) {
    const params = new URLSearchParams();
  console.log(search)

    if (startDate) params.set("startDate", toYearMonthDay(startDate));
    if (endDate) params.set("endDate", toYearMonthDay(endDate))
    if (category) params.set("category", category);
    if (area) params.set("city", area);
    if (page) params.set("page", page);
    if (search) params.set("search", search);
    if (mainCategory) params.set("mainCategory", mainCategory);
    
    params.set("pageSize", 24);
 
    const query = params.toString();
    return query ? `/events?${query}` : "/events";
}