import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { gridDelay } from "../fade";
import { formatPeriod, monthName, type View, type Week } from "./calendar-data";
import styles from "./calendar.module.css";

interface Props {
    weeks: Week[];
    view: View;
}

export default function CalendarPlot({ weeks, view }: Props) {
    const weekly = view === "Weekly";
    const lastWeek = weeks.length - 1;
    const firstDay = new Date(weeks[0].start).getUTCDay();
    const lastDay = lastWeek * 7 + new Date(weeks[lastWeek].end).getUTCDay();
    const [cursor, setCursor] = useState(lastDay);
    const [inspecting, setInspecting] = useState(false);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const tooltipId = useId();
    const helpId = useId();

    const column = Math.floor(cursor / 7);
    const row = cursor % 7;
    const week = weeks[column];
    const day = week.days[row];
    const count = weekly ? week.count : day?.count;
    const range = weekly ? formatPeriod(week.start, week.end) : day && formatPeriod(day.date);
    const peak = Math.max(1, ...weeks.map(week => week.count));

    function inspectPointer(event: PointerEvent<HTMLDivElement>) {
        if (!(event.target instanceof Element)) return;
        const targetWeek = event.target.closest<HTMLElement>("[data-week]");
        if (!targetWeek) return;
        const w = Number(targetWeek.dataset.week);
        // Include the narrow gutters in each hit area, especially on touch screens.
        const bounds = targetWeek.getBoundingClientRect();
        const r = Math.min(6, Math.max(0, Math.floor(7 * (event.clientY - bounds.top) / bounds.height)));
        const date = weeks[w].days[r];
        if (!weekly && !date) {
            setInspecting(false);
            return;
        }
        const tooltip = tooltipRef.current;
        if (!weekly && tooltip && event.pointerType !== "touch") {
            const plot = event.currentTarget.getBoundingClientRect();
            const { width, height } = tooltip.getBoundingClientRect();
            const gap = 10;
            const right = event.clientX + gap;
            const above = event.clientY - height - gap;
            const left = right + width <= document.documentElement.clientWidth - 4
                ? right : Math.max(4, event.clientX - gap - width);
            const top = above >= 4 ? above : event.clientY + gap;
            tooltip.style.inset = `${top - plot.top}px auto auto ${left - plot.left}px`;
        } else {
            tooltip?.style.removeProperty("inset");
        }
        setCursor(date ? w * 7 + r : w * 7 + new Date(weeks[w].end).getUTCDay());
        setInspecting(true);
    }

    function navigate(event: KeyboardEvent<HTMLDivElement>) {
        let next = cursor;
        switch (event.key) {
            case "ArrowLeft": next -= 7; break;
            case "ArrowRight": next += 7; break;
            case "ArrowUp": next -= weekly ? 7 : 1; break;
            case "ArrowDown": next += weekly ? 7 : 1; break;
            case "Home": next = firstDay; break;
            case "End": next = lastDay; break;
            case "Escape": setInspecting(false); return;
            default: return;
        }
        event.preventDefault();
        tooltipRef.current?.style.removeProperty("inset");
        setCursor(Math.max(firstDay, Math.min(lastDay, next)));
        setInspecting(true);
    }

    return (
        <div className={styles.chart} style={{ "--weeks": weeks.length } as CSSProperties}>
            <div className={styles.months} aria-hidden="true">
                {weeks.map((week, i) => {
                    const first = week.days.find(day => day?.date.endsWith("-01"));
                    if (!first || i >= weeks.length - 2) return null;
                    return <span key={first.date} style={{ gridColumn: i + 1 }}>{monthName.format(new Date(first.date))}</span>;
                })}
            </div>
            <div className={styles.weekdays} data-weekly={weekly} aria-hidden="true">
                {["Mon", "Wed", "Fri"].map((name, i) => <span key={name} style={{ gridRow: i * 2 + 2 }}>{name}</span>)}
            </div>
            <span className="sr-only" id={helpId}>Use the arrow keys to explore the calendar. Press Escape to close the detail.</span>
            <div className={styles.plot} role="group" tabIndex={0} aria-label={`${view} contributions`}
                aria-describedby={inspecting ? `${helpId} ${tooltipId}` : helpId}
                onFocus={event => {
                    if (event.currentTarget.matches(":focus-visible")) tooltipRef.current?.style.removeProperty("inset");
                    setInspecting(true);
                }}
                onBlur={() => setInspecting(false)} onKeyDown={navigate}
                onPointerDown={inspectPointer} onPointerMove={inspectPointer}
                onPointerLeave={event => { if (event.pointerType !== "touch") setInspecting(false); }}>
                {weeks.map((week, w) => {
                    const height = Math.ceil(7 * week.count / peak);
                    const weekLevel = Math.ceil(4 * week.count / peak);
                    return (
                        <div key={week.start} className={styles.week} data-week={w}
                            data-highlight={weekly && inspecting && w === column} aria-hidden="true">
                            {week.days.map((day, r) => (
                                <span key={r} className={`${styles.square} ${styles.day}`}
                                    data-level={weekly ? (r >= 7 - height ? weekLevel : 0) : day?.level}
                                    data-highlight={!weekly && inspecting && w === column && r === row}
                                    style={{ "--grid-delay": `${gridDelay(w / weeks.length, r / 7)}ms` } as CSSProperties} />
                            ))}
                        </div>
                    );
                })}
                <div key={view} ref={tooltipRef} id={tooltipId} role="tooltip" aria-hidden={!inspecting} className={styles.tooltip}
                    style={{ "--x": `${100 * (column + 0.5) / weeks.length}%`, "--y": `${weekly ? 0 : 100 * row / 7}%` } as CSSProperties}>
                    <span className="block font-medium">{count?.toLocaleString("en-US")} {count === 1 ? "contribution" : "contributions"}</span>
                    <span className="block text-xs text-muted-foreground">{range}</span>
                </div>
            </div>
        </div>
    );
}
