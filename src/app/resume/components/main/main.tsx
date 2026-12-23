import type { ReactNode } from "react";
import { ArrowUpRight, GitCommitHorizontal } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { getCalendar, getCommits } from "@/lib/activity/github";
import { githubProfile, githubUser } from "@/lib/activity/profiles";
import { itemStep } from "../fade";
import fade from "../fade.module.css";
import Calendar from "./calendar";
import styles from "./main.module.css";

// Matches the rows per column in main.module.css, so both columns fade in together.
const commitRows = 6;

const dateFormat = new Intl.DateTimeFormat("en-US", {
    day: "numeric", month: "short", year: "numeric", timeZone: "America/New_York",
});

function DateLabel({ date }: { date: string }) {
    return <time dateTime={date} className="whitespace-nowrap text-xs text-muted-foreground">{dateFormat.format(new Date(date))}</time>;
}

function ProfileLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a href={href} className="inline-flex items-center gap-0.5 text-xs text-muted-foreground hover:text-foreground hover:underline">
            {children}<ArrowUpRight size={13} aria-hidden="true" />
        </a>
    );
}

function Unavailable({ children }: { children: ReactNode }) {
    return <p className={`${fade.item} py-4 text-sm text-muted-foreground`}>{children}</p>;
}

export default async function Main() {
    const [calendar, commits] = await Promise.allSettled([getCalendar(), getCommits()]);
    for (const feed of [calendar, commits]) {
        if (feed.status === "rejected") console.error("Activity feed unavailable:", feed.reason);
    }

    return (
        <section aria-labelledby="activity-title" className={`${styles.activity} pb-12`}>
            <h2 id="activity-title" className={`${styles.intro} mb-5 text-3xl tracking-tight sm:text-4xl`}>Recent activity</h2>

            <section className={`${styles.calendar} rounded border border-border px-3 py-4 sm:px-5`} aria-labelledby="contribution-title">
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 id="contribution-title" className="flex items-center gap-2 text-lg font-medium">
                        <FaGithub size={17} aria-hidden="true" /> GitHub contributions
                    </h3>
                    <ProfileLink href={githubProfile}>@{githubUser}</ProfileLink>
                </div>
                {calendar.status === "fulfilled" ? <Calendar {...calendar.value} /> : (
                    <Unavailable>The contribution calendar is temporarily unavailable.</Unavailable>
                )}
            </section>

            <section className="mt-8" aria-labelledby="commits-title">
                <h3 id="commits-title" className={`${fade.item} flex items-center gap-2 border-b border-border pb-2 text-xl`}>
                    <GitCommitHorizontal size={16} aria-hidden="true" /> Recent commits
                </h3>
                {commits.status === "rejected" ? (
                    <Unavailable>Commit history is temporarily unavailable.</Unavailable>
                ) : !commits.value.length ? (
                    <Unavailable>No public commits yet.</Unavailable>
                ) : (
                    <ul className={styles.commits}>
                        {commits.value.map((commit, index) => (
                            <li key={commit.url} className={fade.item} style={itemStep(index % commitRows)}>
                                <a href={commit.url} className="group block py-3">
                                    <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-2">
                                        <span className="break-all font-mono text-[11px] text-muted-foreground">{commit.repository}</span>
                                        <DateLabel date={commit.date} />
                                    </div>
                                    <span className="break-words leading-snug group-hover:underline">{commit.subject}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </section>
    );
}
