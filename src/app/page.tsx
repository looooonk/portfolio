import type { ReactNode } from 'react'
import Image from 'next/image'
import portrait from '../../public/me.jpg'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { FaOrcid, FaXTwitter } from "react-icons/fa6";
import { IoDocumentText } from "react-icons/io5";
import Resume from './resume/resume';
import Main from './resume/components/main/main';
import { githubProfile, twitterProfile } from '@/lib/activity/profiles';
import EmblemFilters from './resume/components/emblem-filters';
import ThemeToggle from '@/components/theme-toggle';
import IconLink from "@/components/icon-link";

function TextLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 underline visited:text-blue-400"
        >
            {children}
        </a>
    );
}

function Sidebar() {
    return (
        <div className="flex flex-col items-center lg:items-stretch space-y-5">
            <div className="lg:self-center">
                <Image
                    src={portrait}
                    alt="Me!"
                    sizes="(min-width: 640px) 200px, 180px"
                    preload
                    placeholder="blur"
                    className="object-cover w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] rounded-sm grayscale-[20%]"
                />
            </div>

            <div className="space-y-3 text-center lg:text-left">
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground lg:text-center">Taehoon Hwang</h1>
                <div className="h-px w-full bg-border"></div>
            </div>

            <p className="text-sm sm:text-base text-foreground text-center lg:text-left">
                Incoming Member of Technical Staff
                <br />
                <span className="text-muted-foreground">@ </span>
                <span className="font-semibold text-muted-foreground">Medra</span>
            </p>

            <p className="text-sm text-muted-foreground font-mono break-words text-center lg:text-left">
                taehoon.h [at] columbia [dot] edu
            </p>

            <p className="text-sm text-muted-foreground text-center lg:text-left leading-relaxed">
                I am an undergraduate student studying computer science at{' '}
                <TextLink href="https://www.columbia.edu/">Columbia University</TextLink>
                . My research focuses on natural language processing, particularly with large language models and reinforcement learning.
                I am planning on joining{' '}
                <TextLink href="https://www.medra.ai/">Medra</TextLink>
                {' '}as a full-time Member of Technical Staff post-graduation.
            </p>

            <div className="flex gap-4 justify-center lg:justify-start">
                <IconLink
                    href="https://www.linkedin.com/in/taehoon-hwang/"
                    label="LinkedIn profile"
                >
                    <FaLinkedin size={24} />
                </IconLink>
                <IconLink
                    href={twitterProfile}
                    label="X profile"
                >
                    <FaXTwitter size={24} />
                </IconLink>
                <IconLink
                    href={githubProfile}
                    label="GitHub profile"
                >
                    <FaGithub size={24} />
                </IconLink>
                <IconLink
                    href="https://orcid.org/0009-0005-6452-9258"
                    label="ORCID profile"
                >
                    <FaOrcid size={24} />
                </IconLink>
                <IconLink
                    href="/CV.pdf"
                    label="Curriculum vitae"
                >
                    <IoDocumentText size={24} />
                </IconLink>
            </div>
        </div>
    );
}

export default function Home() {
    return (
        <div className="min-h-screen">
            <EmblemFilters />
            <ThemeToggle />

            <div className="mx-auto min-h-screen max-w-[88rem] lg:flex">
                <aside className="lg:w-80 xl:w-96 lg:flex-shrink-0 lg:border-r lg:border-border">
                    <div className="sidebar-scroll flex items-start justify-center px-6 pt-10 pb-4 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:px-10 lg:pb-10">
                        <Sidebar />
                    </div>
                </aside>

                <main className="min-w-0 flex-1">
                    <Resume main={<Main />} />
                </main>
            </div>
        </div>
    );
}
