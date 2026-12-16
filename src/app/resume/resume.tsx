"use client";

import type { ReactNode } from "react";
import { useState, useSyncExternalStore } from "react";
import { preload } from "react-dom";
import { getImageProps } from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { House } from "lucide-react";
import { cn } from "@/lib/utils";

import Education from "./components/education";
import Experience from "./components/experience";
import Projects from "./components/projects";
import Activities from "./components/activities";
import Awards from "./components/awards";
import Skills from "./components/skills";
import Publications from "./components/publications";
import { emblemProps, type Organization } from "./components/emblems";

const tabs = [
    { key: "main", label: "Main" },
    { key: "education", label: "Education" },
    { key: "experience", label: "Experience" },
    { key: "projects", label: "Projects" },
    { key: "activities", label: "Activities" },
    { key: "publications", label: "Publications & Contributions" },
    { key: "awards", label: "Honors & Awards" },
    { key: "skills", label: "Skills" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

const tabContent: Record<Exclude<TabKey, "main">, ReactNode> = {
    education: <Education />,
    experience: <Experience />,
    projects: <Projects />,
    activities: <Activities />,
    publications: <Publications />,
    awards: <Awards />,
    skills: <Skills />,
};

// Start the first rows' logos before AnimatePresence finishes the outgoing tab.
const tabEmblems: Partial<Record<TabKey, Organization[]>> = {
    education: ["Columbia University", "Purdue University"],
    experience: ["Medra", "Columbia University", "Asteromorph", "Purdue University"],
    awards: ["Columbia University", "Purdue University", "Pohang University", "Microsoft"],
};

function preloadTabEmblems(tab: TabKey) {
    for (const organization of tabEmblems[tab] ?? []) {
        const { props } = getImageProps({ ...emblemProps(organization), alt: "" });
        preload(props.src, { as: "image", imageSrcSet: props.srcSet, imageSizes: props.sizes });
    }
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
    const preference = window.matchMedia(reducedMotionQuery);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
}

export default function Resume({ main }: { main: ReactNode }) {
    const [activeTab, setActiveTab] = useState<TabKey>("main");
    const reduceMotion = useSyncExternalStore(
        subscribeToReducedMotion,
        () => window.matchMedia(reducedMotionQuery).matches,
        () => false,
    );

    const content = activeTab === "main" ? main : tabContent[activeTab];

    return (
        <div className="text-foreground flex flex-col px-6 sm:px-10 xl:px-14 pt-8 lg:pt-14">
            <nav aria-label="Portfolio sections" className="grid grid-cols-2 gap-1 rounded-md border border-border bg-secondary p-1 sm:grid-cols-3 lg:flex lg:flex-wrap lg:gap-0 lg:rounded-none lg:border-0 lg:border-b lg:bg-transparent lg:p-0">
                {tabs.map(({ key, label }) => (
                    <button
                        key={key}
                        type="button"
                        aria-pressed={activeTab === key}
                        onPointerEnter={() => preloadTabEmblems(key)}
                        onFocus={() => preloadTabEmblems(key)}
                        onClick={() => {
                            preloadTabEmblems(key);
                            setActiveTab(key);
                        }}
                        className={cn(
                            "relative inline-flex items-center justify-center gap-1.5 rounded px-2.5 py-2 text-xs font-medium transition-colors sm:text-sm lg:-mb-px lg:rounded-none lg:border-b-2 lg:border-transparent lg:py-2.5",
                            activeTab === key
                                ? "bg-background text-foreground shadow-sm lg:border-foreground lg:bg-transparent lg:shadow-none"
                                : "text-muted-foreground hover:text-foreground lg:hover:border-border",
                            key === "main" && "font-semibold lg:mr-2 lg:after:absolute lg:after:-right-1 lg:after:h-4 lg:after:border-r lg:after:border-border",
                        )}
                    >
                        {key === "main" && <House size={13} aria-hidden="true" />}
                        {label}
                    </button>
                ))}
            </nav>

            <div className="pt-6">
                {reduceMotion ? content : (
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 1, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.48, ease: [0.4, 0, 0.2, 1] }}
                        >
                            {content}
                        </motion.div>
                    </AnimatePresence>
                )}
            </div>
        </div>
    );
}
