import type { getCalendar } from "@/lib/activity/github";

export type CalendarData = Awaited<ReturnType<typeof getCalendar>>;
export type View = "Daily" | "Weekly";
type Day = CalendarData["days"][number];

export interface Week {
    days: (Day | undefined)[];
    start: string;
    end: string;
    count: number;
}

export const monthName = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const dateFormat = new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

export function formatPeriod(start: string, end = start) {
    return dateFormat.formatRange(new Date(start), new Date(end));
}

export function groupWeeks(days: CalendarData["days"]) {
    const weeks: Week[] = [];
    for (const day of days) {
        const week = weeks[day.week] ??= {
            days: Array<Day | undefined>(7).fill(undefined), start: day.date, end: day.date, count: 0,
        };
        week.days[new Date(day.date).getUTCDay()] = day;
        week.end = day.date;
        week.count += day.count;
    }
    return weeks;
}
