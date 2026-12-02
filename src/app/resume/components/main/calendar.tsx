"use client";

import { useMemo, useState } from "react";
import { groupWeeks, type CalendarData, type View } from "./calendar-data";
import CalendarPlot from "./calendar-plot";
import styles from "./calendar.module.css";

export default function Calendar({ days, summary }: CalendarData) {
    const [view, setView] = useState<View>("Daily");
    const weeks = useMemo(() => groupWeeks(days), [days]);

    return (
        <figure aria-label={summary}>
            <CalendarPlot weeks={weeks} view={view} />
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-muted-foreground">
                <span>{summary}</span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span aria-label="Color intensity increases with contributions" className="inline-flex items-center gap-1">
                        Less
                        {[0, 1, 2, 3, 4].map(level => (
                            <span key={level} data-level={level} className={`${styles.square} size-2.5`} />
                        ))}
                        More
                    </span>
                    <div role="group" aria-label="Calendar view" className={styles.toggle} data-weekly={view === "Weekly"}>
                        {(["Daily", "Weekly"] as const).map(option => (
                            <button key={option} type="button" aria-pressed={view === option} onClick={() => setView(option)}>
                                {option}
                            </button>
                        ))}
                    </div>
                </div>
            </figcaption>
        </figure>
    );
}
