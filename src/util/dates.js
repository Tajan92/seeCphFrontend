const today = () => new Date();
    
export const toYearMonthDay = (d) => d.toLocaleDateString("sv-SE", { timeZone: "Europe/Copenhagen" });
export const toDayMonthYear = (d) => d.toLocaleDateString("da-DK", { timeZone: "Europe/Copenhagen" });

export function getToday() {
    return [today(), today()];
};

export function getTomorrow() {
    return [addDays(today(), 1), addDays(today(), 1)];        
};

export function getWeekend() {
    const day = today().getDay();                     
    if (day === 0) return [today(), today()];           
    if (day === 6) return [today(), addDays(today(), 1)]; 
    const saturday = addDays(today(), 6 - day);
    return [saturday, addDays(saturday, 1)];
};

export function getWeek() {
    return [today(), addDays(today(), 6)];
};

export const stringToDK = (date) => {
    if (!date) return "";
    const [year, month, day] = date.split("-");
    return `${day}-${month}-${year}`;
};

const addDays = (d, n) => {
    const x = new Date(d);
    x.setDate(x.getDate() + n);
    return x;                 
};

