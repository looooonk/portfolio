import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, GitCommitHorizontal, Play } from "lucide-react";
import { FaGithub, FaXTwitter } from "react-icons/fa6";

import { getCalendar, getCommits } from "@/lib/activity/github";
import { githubProfile, githubUser, twitterProfile, twitterUser } from "@/lib/activity/profiles";
import { savedTweets } from "@/lib/activity/saved-tweets";
import { getTweets } from "@/lib/activity/twitter";
import { itemStep } from "../fade";
import fade from "../fade.module.css";
import Calendar from "./calendar";
import styles from "./main.module.css";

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
    const [calendar, commits, tweets] = await Promise.allSettled([getCalendar(), getCommits(), getTweets()]);
    for (const feed of [calendar, commits, tweets]) {
        if (feed.status === "rejected") console.error("Activity feed unavailable:", feed.reason);
    }
    const recentTweets = tweets.status === "fulfilled" ? tweets.value : savedTweets;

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

            <div className={`${styles.feeds} mt-8`}>
                <section aria-labelledby="commits-title">
                    <h3 id="commits-title" className={`${fade.item} flex items-center gap-2 border-b border-border pb-2 text-xl`}>
                        <GitCommitHorizontal size={16} aria-hidden="true" /> Recent commits
                    </h3>
                    {commits.status === "rejected" ? (
                        <Unavailable>Commit history is temporarily unavailable.</Unavailable>
                    ) : !commits.value.length ? (
                        <Unavailable>No public commits yet.</Unavailable>
                    ) : (
                        <ul className="divide-y divide-border">
                            {commits.value.map((commit, index) => (
                                <li key={commit.url} className={fade.item} style={itemStep(index)}>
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

                <section aria-labelledby="tweets-title">
                    <div className={`${fade.item} flex flex-wrap items-baseline justify-between gap-x-2 border-b border-border pb-2`}>
                        <h3 id="tweets-title" className="flex items-center gap-2 text-xl">
                            <FaXTwitter size={14} aria-hidden="true" /> Recent tweets
                        </h3>
                        <ProfileLink href={twitterProfile}>@{twitterUser}</ProfileLink>
                    </div>
                    <ul className="divide-y divide-border">
                        {recentTweets.map((tweet, index) => (
                            <li key={tweet.url} className={fade.item} style={itemStep(index)}>
                                <a href={tweet.url} className="group flex items-start justify-between gap-3 py-3">
                                    <div className="min-w-0">
                                        <DateLabel date={tweet.date} />
                                        <p className="mt-1 whitespace-pre-line break-words leading-snug group-hover:underline">{tweet.text || "View media"}</p>
                                    </div>
                                    {tweet.thumbnail && (
                                        <span className="relative mt-1 shrink-0">
                                            <Image src={tweet.thumbnail} width={80} height={60} sizes="80px" loading="eager"
                                                className="h-[60px] w-20 rounded-sm border border-border object-cover"
                                                alt={tweet.mediaLabel ?? ""} />
                                            {tweet.mediaLabel === "Video" && (
                                                <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
                                                    <Play size={18} className="fill-white text-white drop-shadow" />
                                                </span>
                                            )}
                                        </span>
                                    )}
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </section>
    );
}
