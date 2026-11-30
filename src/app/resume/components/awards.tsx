import type { ReactNode } from "react";
import ResumeEntry, { Timeline } from "./resume-entry";
import type { Organization } from "./emblems";

interface Award {
    name: Organization;
    title: string;
    issuer: string;
    year: string;
    description: ReactNode;
}

const awards: Award[] = [
    {
        name: "Columbia University",
        title: "Dean's List",
        issuer: "Columbia University",
        year: "2025, 2026",
        description:
            "Earned Dean's List designation for Fall 2025 and Spring 2026.",
    },
    {
        name: "Purdue University",
        title: "Dean's List & Semester Honors",
        issuer: "Purdue University",
        year: "2023, 2024, 2025",
        description:
            "Earned both Dean's List and Semester Honors for Fall 2023, Spring 2024, Fall 2024, and Spring 2025.",
    },
    {
        name: "Purdue University",
        title: "Purdue Office of Undergraduate Research Grant",
        issuer: "Purdue University",
        year: "2024",
        description:
            <>Received $500 from the OUR for project&nbsp;
                <span className="italic">WUMT: Wavelet U-Net Motion Transformer</span>.
            </>,
    },
    {
        name: "Pohang University",
        title: "Excellence Award for the Gifted School Research Conference",
        issuer: "Pohang University of Science & Technology",
        year: "2022",
        description:
            "Recognized for a presentation on open-set recognition with ResNet models.",
    },
    {
        name: "Microsoft",
        title: "Azure AI Fundamentals Certification",
        issuer: "Microsoft",
        year: "2022",
        description:
            "Achieved AI-900 certification on AI and Microsoft Azure fundamentals.",
    },
];

export default function Awards() {
    return (
        <Timeline>
            {awards.map(({ name, title, issuer, year, description }) => (
                <ResumeEntry key={title} title={title} emblem={name} range={year} subtitle={issuer}>
                    <p className="text-muted-foreground">{description}</p>
                </ResumeEntry>
            ))}
        </Timeline>
    );
}
