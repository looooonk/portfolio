import { Children, type ReactNode, type Ref } from "react";
import Image from "next/image";
import IconLink from "@/components/icon-link";
import EntryFigure, { type ResumeFigure } from "./entry-figure";
import { emblems, type Organization } from "./emblems";
import styles from "./timeline.module.css";
import { itemStep } from "./fade";

export interface EntryLink {
    href: string;
    label: string;
    icon: ReactNode;
}

export type EntryStatus = "upcoming" | "active" | "past";

interface ResumeEntryProps {
    title: string;
    range: string;
    status?: EntryStatus;
    emblem?: Organization;
    figure?: ResumeFigure;
    titleLinks?: EntryLink[];
    subtitle?: ReactNode;
    subtitleLinks?: EntryLink[];
    location?: string;
    children?: ReactNode;
}

function EntryLinks({ links }: { links: EntryLink[] }) {
    return (
        <>
            {links.map(({ href, label, icon }) => (
                <IconLink
                    key={href}
                    href={href}
                    label={label}
                    className="text-muted-foreground hover:text-foreground"
                >
                    {icon}
                </IconLink>
            ))}
        </>
    );
}

interface ResumeListProps {
    children: ReactNode;
    className: string;
    ref?: Ref<HTMLOListElement>;
}

export function ResumeList({ children, className, ref }: ResumeListProps) {
    return (
        <ol ref={ref} role="list" className={`mb-20 pt-4 ${className}`}>
            {Children.map(children, (entry, index) => (
                <li className={styles.item} style={itemStep(index)}>
                    {entry}
                </li>
            ))}
        </ol>
    );
}

export function Timeline({ children }: { children: ReactNode }) {
    return <ResumeList className="max-w-4xl">{children}</ResumeList>;
}

export default function ResumeEntry({
    title,
    range,
    status = range.endsWith(" - Present") ? "active" : "past",
    emblem,
    figure,
    titleLinks,
    subtitle,
    subtitleLinks,
    location,
    children,
}: ResumeEntryProps) {
    return (
        <article className={styles.entry} data-status={status}>
            <p className="mb-1.5 flex flex-wrap items-baseline gap-x-2 text-sm leading-5">
                <span>{range.replace(" - ", " – ")}</span>
                {location && (
                    <span className="text-muted-foreground">
                        <span aria-hidden="true" className="mr-2">·</span>
                        {location}
                    </span>
                )}
            </p>
            <div className={figure ? styles.illustratedHeader : styles.header}>
                {emblem && (
                    <Image
                        src={emblems[emblem]}
                        data-organization={emblem}
                        alt=""
                        width={44}
                        height={44}
                        className={styles.emblem}
                    />
                )}
                <div className={styles.title}>
                    <h3 className="text-xl font-bold leading-tight text-foreground">{title}</h3>
                    {titleLinks && <EntryLinks links={titleLinks} />}
                </div>
                {subtitle && (
                    <div className={styles.subtitle}>
                        <p>{subtitle}</p>
                        {subtitleLinks && <EntryLinks links={subtitleLinks} />}
                    </div>
                )}
                {figure && <EntryFigure title={title} figure={figure} />}
            </div>
            {children && <div className="mt-3">{children}</div>}
        </article>
    );
}
