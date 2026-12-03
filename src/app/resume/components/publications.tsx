import type { ReactNode } from "react";
import { IoDocumentText } from "react-icons/io5";
import memento from "../figures/memento.webp";
import liveNewsBench from "../figures/livenewsbench.webp";
import spacer from "../figures/spacer.webp";
import type { ResumeFigure } from "./entry-figure";
import ResumeEntry, { Timeline, type EntryLink } from "./resume-entry";

interface PublicationEntryProps {
    name: string;
    range: string;
    figure: ResumeFigure;
    authors: string;
    venue: string;
    link?: string;
    children?: ReactNode;
}

function PublicationEntry({ name, range, figure, authors, venue, link, children }: PublicationEntryProps) {
    const links: EntryLink[] = link
        ? [{ href: link, label: `${name} publication`, icon: <IoDocumentText size={18} /> }]
        : [];

    return (
        <ResumeEntry
            title={name}
            range={range}
            figure={figure}
            titleLinks={links}
            subtitle={authors}
            location={venue}
        >
            {children}
        </ResumeEntry>
    );
}

export default function Publications() {
    return (
        <Timeline>
            <PublicationEntry
                name="MEMENTO: Learning Context Management for Long Context Processing Agents"
                figure={{
                    image: memento,
                    caption: "Figure 1. How compaction, context folding, and backtracking handle the same conversation history.",
                    source: "https://arxiv.org/html/2611.00244v1#S1.F1",
                }}
                range="Oct. 2026"
                authors="Yunfan Zhang, Taehoon Hwang, Kathleen McKeown, Smaranda Muresan"
                venue="arXiv"
                link="https://arxiv.org/abs/2611.00244"
            >
                <p className="text-muted-foreground">
                    LLM agents processing long inputs must decide what information to retain within a limited context window. We introduce MEMENTO, a long-context agent that learns to compress its history into useful notes through supervised fine-tuning and reinforcement learning. Across four book-level question answering benchmarks, MEMENTO processes books of up to 2.5 million tokens while keeping at most 20,000 tokens in context.
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                    Co-author.
                </p>
            </PublicationEntry>

            <PublicationEntry
                name="LiveNewsBench: Evaluating LLM Web Search Capabilities with Freshly Curated News"
                figure={{
                    image: liveNewsBench,
                    caption: "Figure 1. LiveNewsBench turns recent news articles into verified questions and answers.",
                    source: "https://arxiv.org/html/2602.13543v1#S2.F1",
                }}
                range="Feb. 2026"
                authors="Yunfan Zhang, Kathleen McKeown, Smaranda Muresan"
                venue="ICML 2026"
                link="https://openreview.net/pdf?id=8fIsZEGmh1"
            >
                <p className="text-muted-foreground">
                    Large Language Models (LLMs) with agentic web search capabilities show strong potential for tasks requiring real-time information access and complex fact retrieval, yet evaluating such systems remains challenging. We introduce LiveNewsBench, a rigorous and regularly updated benchmark designed to assess the agentic web search abilities of LLMs.
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                    Contributor (non-author).
                </p>
            </PublicationEntry>

            <PublicationEntry
                name="Spacer: Towards Engineered Scientific Inspiration"
                figure={{
                    image: spacer,
                    caption: "Figure 1. Spacer builds a keyword graph from papers and uses it to propose new scientific concepts.",
                    source: "https://arxiv.org/html/2508.17661v1#S0.F1",
                }}
                range="Aug. 2025"
                authors="Minhyeong Lee et al."
                venue="arXiv"
                link="https://arxiv.org/abs/2508.17661"
            >
                <p className="text-muted-foreground">
                    Recent advances in LLMs have made automated scientific research the next frontline in the path to artificial superintelligence. However, these systems are bound either to tasks of narrow scope or the limited creative capabilities of LLMs. We propose Spacer, a scientific discovery system that develops creative and factually grounded concepts without external intervention.
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                    Co-author.
                </p>
            </PublicationEntry>
        </Timeline>
    );
}
