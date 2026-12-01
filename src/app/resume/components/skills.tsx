import { useLayoutEffect, useRef } from "react";
import { ResumeList } from "./resume-entry";

interface SkillCategory {
    title: string;
    items: string[];
}

/** Sorts in place; safe here because each call receives a fresh literal. */
function sorted(items: string[]): string[] {
    return items.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
}

const skillCategories: SkillCategory[] = [
    {
        title: "Programming Languages & Frameworks",
        items: sorted([
            "Bash", "C / C++", "Express.js", "Flask", "HTML / CSS", "Java",
            "JavaScript", "Next.js", "Python", "R", "React", "Rust", "SQL",
            "Tailwind CSS", "TypeScript", "x86 Assembly (AT&T)",
        ]),
    },
    {
        title: "Dev & Research Tools",
        items: sorted([
            "Conda", "Docker", "Docker Swarm", "Git / GitHub", "Grafana",
            "IntelliJ", "Kubernetes", "LaTeX", "MLflow", "Micromamba", "Overleaf",
            "Prometheus", "PyCharm", "Slurm", "TensorBoard", "Traefik",
            "Typst", "UNIX", "VS Code", "Visual Studio", "uv", "W&B",
        ]),
    },
    {
        title: "Libraries",
        items: sorted([
            "Hugging Face", "Keras", "Matplotlib", "NumPy", "OpenAI",
            "OpenCV", "Pandas", "PyTorch", "PyTorch Lightning", "Ray",
            "Scikit-learn", "Seaborn", "TensorFlow", "Transformers",
            "SGLang", "Unsloth", "verl", "xFormers", "llama.cpp", "trl", "vLLM",
        ]),
    },
    {
        title: "Research Topics",
        items: sorted([
            "Computer Vision", "Diffusion Models",
            "Distributed & 5D Parallel Training", "Generative AI",
            "Graph Neural Networks", "Group Neural Networks",
            "Large Language Models", "Fine-tuning", "Post-training", "Distillation",
            "Natural Language Processing", "Reinforcement Learning",
        ]),
    },
];

function SkillCategorySection({ title, items }: SkillCategory) {
    return (
        <section>
            <h3 className="font-bold text-foreground mb-3">{title}</h3>
            <div className="flex flex-wrap gap-2">
                {items.map(item => (
                    <span
                        key={item}
                        data-skill
                        className="text-sm px-2.5 py-1 rounded border border-border bg-secondary text-foreground"
                    >
                        {item}
                    </span>
                ))}
            </div>
        </section>
    );
}

export default function Skills() {
    const listRef = useRef<HTMLOListElement>(null);

    useLayoutEffect(() => {
        const list = listRef.current;
        if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const bounds = list.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;

        // Use the wrapped positions so each row starts while the row above is still fading in.
        const animations = Array.from(list.querySelectorAll("[data-skill]"), skill => {
            const { left, top } = skill.getBoundingClientRect();
            const horizontalDelay = 180 * (left - bounds.left) / bounds.width;
            const verticalDelay = 440 * (top - bounds.top) / bounds.height;
            return skill.animate([{ opacity: 0 }, { opacity: 1 }], {
                delay: horizontalDelay + verticalDelay,
                duration: 280,
                easing: "ease-out",
                fill: "backwards",
            });
        });

        return () => animations.forEach(animation => animation.cancel());
    }, []);

    return (
        <ResumeList ref={listRef} className="space-y-8">
            {skillCategories.map(category => (
                <SkillCategorySection key={category.title} {...category} />
            ))}
        </ResumeList>
    );
}
