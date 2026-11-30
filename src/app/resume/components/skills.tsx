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
    return (
        <ResumeList className="space-y-8">
            {skillCategories.map(category => (
                <SkillCategorySection key={category.title} {...category} />
            ))}
        </ResumeList>
    );
}
