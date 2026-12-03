import type { ReactNode } from "react";
import betterCodex from "../figures/better-codex.webp";
import graduateSchoolAgent from "../figures/graduate-school-agent.webp";
import factorioTechTree from "../figures/factorio-tech-tree.webp";
import jsonlViewer from "../figures/jsonl-viewer.webp";
import stackRotation from "../figures/stack-rotation.webp";
import equivariantPrediction from "../figures/equivariant-prediction.webp";
import modifiedBenford from "../figures/modified-benford.webp";
import wumt from "../figures/wumt.webp";
import contextualDiffusion from "../figures/contextual-diffusion.webp";
import type { ResumeFigure } from "./entry-figure";
import { githubIcon, globeIcon } from "./link-icons";
import ResumeEntry, { Timeline, type EntryLink } from "./resume-entry";

interface ProjectEntryProps {
    name: string;
    range: string;
    figure: ResumeFigure;
    repoLink?: string;
    siteLink?: string;
    children?: ReactNode;
}

function ProjectEntry({ name, range, figure, repoLink, siteLink, children }: ProjectEntryProps) {
    const links: EntryLink[] = [];
    if (repoLink) {
        links.push({
            href: repoLink,
            label: `${name} repository`,
            icon: githubIcon,
        });
    }
    if (siteLink) {
        links.push({
            href: siteLink,
            label: `${name} website`,
            icon: globeIcon,
        });
    }

    return (
        <ResumeEntry title={name} range={range} titleLinks={links} figure={figure}>
            {children}
        </ResumeEntry>
    );
}

export default function Projects() {
    return (
        <Timeline>
            <ProjectEntry
                name="better-codex"
                figure={{
                    image: betterCodex,
                    caption: "A rendered equation in the conversation pane, with the session timeline on the right.",
                    source: "https://github.com/looooonk/better-codex/blob/main/.github/assets/latex-conversation.png",
                }}
                range="Jun. 2026 - Present"
                repoLink="https://github.com/looooonk/better-codex"
            >
                <ul className="list-disc pl-5">
                    <li>
                        Reengineered the Codex CLI as a standalone, full-screen Rust TUI with a dashboard and session-focused workspace
                    </li>
                    <li>
                        Built thread and session management for searching, resuming, forking, renaming, archiving, and deleting agent work
                    </li>
                    <li>
                        Integrated live tool output, command approvals, sandbox controls, git diff review, and account usage monitoring into a unified interface
                    </li>
                </ul>
            </ProjectEntry>
            <ProjectEntry
                name="Graduate School Research Agent"
                figure={{
                    image: graduateSchoolAgent,
                    caption: "The terminal dashboard tracks the search progress for each graduate program.",
                    source: "https://github.com/looooonk/graduate-school-agent/blob/main/resources/demo.gif",
                }}
                range="Apr. 2026 - Present"
                repoLink="https://github.com/looooonk/graduate-school-agent"
            >
                <ul className="list-disc pl-5">
                    <li>
                        Developed agentic system to research graduate school programs, including fitness, quality, and difficulty
                    </li>
                    <li>
                        Implemented agentic retrieval loop, LLM quality judging, CV-aware fit assessment, and gap-fill passes using the Anthropic SDK
                    </li>
                    <li>
                        Added rich reporting using markdown files, full trajectory viewing and analysis, and interactive UIs
                    </li>
                </ul>
            </ProjectEntry>
            <ProjectEntry
                name="Factorio Tech Tree"
                figure={{
                    image: factorioTechTree,
                    caption: "The prerequisites for rail support foundations in the Space Age technology tree.",
                    source: "https://github.com/looooonk/factorio-tech-tree/blob/main/resources/sample_image.png",
                }}
                range="Feb. 2026 - Present"
                repoLink="https://github.com/looooonk/factorio-tech-tree/"
                siteLink="https://factorio-tech-tree.com/"
            >
                <ul className="list-disc pl-5">
                    <li>
                        Developed an interactive technology tree viewer for the game Factorio, along with a crawler to automatically collect relevant data from wiki pages
                    </li>
                    <li>
                        Utilized dynamic tree structuring and full child search features using graph distance algorithms in TypeScript
                    </li>
                    <li>
                        Deployed website using Vercel with production optimization for faster image rendering and tree processing
                    </li>
                </ul>
            </ProjectEntry>
            <ProjectEntry
                name="CLI JSONL Viewer"
                figure={{
                    image: jsonlViewer,
                    caption: "A HellaSwag record expanded in the JSON Lines viewer.",
                    source: "https://github.com/looooonk/jsonl-viewer/blob/main/resources/hellaswag_sample.png",
                }}
                range="Jan. 2026 - Jun. 2026"
                repoLink="https://github.com/looooonk/jsonl-viewer"
            >
                <ul className="list-disc pl-5">
                    <li>
                        Developed CLI-based JSON lines (.jsonl) file analyzer using Python and curses for macOS and Linux systems
                    </li>
                    <li>
                        Implemented vim-like structure for in-program command analysis and execution along with custom colored themes
                    </li>
                    <li>
                        Made available for download via source compilation and Homebrew taps
                    </li>
                </ul>
            </ProjectEntry>
            <ProjectEntry
                name="Stack Rotation"
                figure={{
                    image: stackRotation,
                    caption: "Fixed rotation matrices act on the low-rank factors to form the weight update.",
                }}
                range="May 2025 - Aug. 2025"
            >
                <ul className="list-disc pl-5">
                    <li>
                        Developed full-rank fine-tuning LoRA methodology with PyTorch and Unsloth using stochastically sampled rotation matrices
                    </li>
                    <li>
                        Achieved SOTA-comparable performance when compared to LoRA variants such as DoRA, VeRA, and HiRA
                    </li>
                    <li>
                        Constructed parallel fine-tuning orchestrator using Ray, Grafana, Prometheus, and Docker
                    </li>
                </ul>
            </ProjectEntry>
            <ProjectEntry
                name="Rotationally Equivariant Spatio-temporal Prediction"
                figure={{
                    image: equivariantPrediction,
                    caption: "A Moving MNIST example from the experiment notebook. The ten input frames appear above the ten target frames.",
                }}
                range="Feb. 2025 - Apr. 2025"
            >
                <ul className="list-disc pl-5">
                    <li>
                        Developed spatio-temporal predictive models with rotational equivariance to improve real-world performance and adapt to out-of-distribution inputs
                    </li>
                    <li>
                        Composed training infrastructure using PyTorch Lightning and distributed high-performance computing nodes
                    </li>
                    <li>
                        Compared multiple methods of injecting rotational equivariance using steerable wavelet filters, group equivariance CNNs, and equivariant attention modules
                    </li>
                    <li>
                        Improved baseline spatio-temporal predictive models with out-of-distribution input in both synthetic and in-the-wild datasets
                    </li>
                </ul>
            </ProjectEntry>
            <ProjectEntry
                name="Financial Anomaly Detection with Modified Benford's Law"
                figure={{
                    image: modifiedBenford,
                    caption: "First-digit frequencies in stock returns compared with the original and modified Benford predictions.",
                }}
                range="Jan. 2025 - Mar. 2025"
            >
                <ul className="list-disc pl-5">
                    <li>
                        Suggested novel alteration of Benford&apos;s Law applicable to stock return data based on the Student-L&eacute;vy process
                    </li>
                    <li>
                        Proved algorithm utility with real-life stock data and demonstrated 60% improvement over conventional methods
                    </li>
                    <li>
                        Utilized new algorithm to detect financial anomalies in stock return data based on information from fitted location-scale t-distributions
                    </li>
                </ul>
            </ProjectEntry>
            <ProjectEntry
                name="WUMT: Wavelet U-Net Motion Transformer"
                figure={{
                    image: wumt,
                    caption: "The WUMT architecture combines wavelet encoding with motion prediction at multiple scales.",
                }}
                range="Jul. 2024 - Mar. 2025"
            >
                <ul className="list-disc pl-5">
                    <li>
                        Developed a novel motion prediction model utilizing wavelet U-Net and transformer architecture
                    </li>
                    <li>
                        Improved motion prediction accuracy by 20% over baseline models in synthetic datasets
                    </li>
                    <li>
                        Theorized and implemented a novel training pipeline with multi-scale wavelet decomposition and attention mechanisms
                    </li>
                </ul>
            </ProjectEntry>
            <ProjectEntry
                name="Contextual-Diffusion"
                figure={{
                    image: contextualDiffusion,
                    caption: "An initial image, its generated context, and the result after one refinement pass.",
                    source: "https://github.com/looooonk/contextual_diffusion/blob/master/Assets/result1.png",
                }}
                range="Feb. 2023 - Aug. 2023"
                repoLink="https://github.com/looooonk/GPT4-Contextual-Diffusion"
            >
                <ul className="list-disc pl-5">
                    <li>
                        Improved cohesion and features of Stable Diffusion model output utilizing spatial context from LLMs
                    </li>
                    <li>
                        Developed pipeline incorporating Mask-RCNN models as translation layers between LLMs and Stable Diffusion
                    </li>
                    <li>
                        Generated and annotated image segmentation datasets for supervised learning of Mask-RCNN models
                    </li>
                </ul>
            </ProjectEntry>
        </Timeline>
    );
}
