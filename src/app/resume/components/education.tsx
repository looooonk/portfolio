import type { ReactNode } from "react";
import Course from "./course";
import ResumeEntry, { Timeline, type EntryStatus } from "./resume-entry";
import type { Organization } from "./emblems";

interface EducationEntryProps {
    name: Organization;
    location: string;
    degreeOrNotes: string;
    range: string;
    status?: EntryStatus;
    children?: ReactNode;
}

function EducationEntry({ name, location, degreeOrNotes, range, status, children }: EducationEntryProps) {
    return (
        <ResumeEntry
            title={name}
            emblem={name}
            range={range}
            status={status}
            subtitle={degreeOrNotes}
            location={location}
        >
            {children}
        </ResumeEntry>
    );
}

export default function Education() {
    return (
        <Timeline>
            <EducationEntry
                name="Columbia University"
                location="New York, NY"
                degreeOrNotes="B.S. in Computer Science, Fu Foundation School of Engineering and Applied Science"
                range="Aug. 2025 - May 2027"
                status="active"
            >
                <div className="space-y-2">
                    <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-baseline sm:gap-6">
                        <span>
                            <span className="font-semibold">GPA:</span> 4.05 / 4.33
                        </span>
                        <span>
                            <span className="font-semibold">Core GPA:</span> 4.19 / 4.33
                        </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-start">
                        <span className="font-semibold sm:whitespace-nowrap">
                            Relevant Courses:
                        </span>
                        <div className="mt-1 flex-1 min-w-0 sm:mt-0 sm:ml-2 text-sm sm:text-base">
                            <Course name="Computer Science Theory" code="COMS W3261" semester="Took Fall 2025" grade="A+"/>, {" "}
                            <Course name="Programming Languages and Translators" code="COMS W4115" semester="Took Fall 2025" grade="A"/>, {" "}
                            <Course name="Introduction to Databases" code="COMS W4111" semester="Took Fall 2025" grade="A+"/>, {" "}
                            <Course name="Projects in Computer Science" code="COMS W4901" semester="Took Fall 2025 & Spring 2026" grade="A"/>, {" "}
                            <Course name="Theory ML Interaction" code="COMS W4995" semester="Took Spring 2026" grade="A+"/>, {" "}
                            <Course name="Natural Language Processing" code="COMS W4705" semester="Took Spring 2026" grade="A+"/>, {" "}
                            <Course name="Intro to Computational Complexity" code="COMS W4236" semester="Taking Fall 2026"/>, {" "}
                            <Course name="Machine Learning Theory" code="COMS W4773" semester="Taking Fall 2026"/>, {" "}
                            <Course name="Natural Language Generation and Summarization" code="COMS E6975" semester="Taking Fall 2026"/>, {" "}
                            <Course name="Algorithms in LLMs" code="COMS E6998" semester="Taking Fall 2026"/>, {" "}
                            <Course name="Scaling LLMs" code="COMS E6998" semester="Taking Fall 2026"/>
                        </div>
                    </div>
                </div>
            </EducationEntry>

            <EducationEntry
                name="Purdue University"
                location="West Lafayette, IN"
                degreeOrNotes="B.S. in Computer Science, Minor in Mathematics, Machine Intelligence and Algorithmic Foundations Track"
                range="Aug. 2023 - May 2025"
            >
                <div className="space-y-2">
                    <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-baseline sm:gap-6">
                        <span>
                            <span className="font-semibold">GPA:</span> 4.00 / 4.00
                        </span>
                        <span>
                            <span className="font-semibold">Core GPA:</span> 4.00 / 4.00
                        </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-start">
                        <span className="font-semibold sm:whitespace-nowrap">
                            Relevant Courses:
                        </span>
                        <div className="mt-1 flex-1 min-w-0 sm:mt-0 sm:ml-2 text-sm sm:text-base">
                            <Course name="Probability" code="MA 41600" semester="Took Spring 2024" grade="A+" />, {" "}
                            <Course name="Linear Algebra" code="MA 26500" semester="Took Fall 2023" grade="A+" />, {" "}
                            <Course name="Quantum ML Research" code="PHYS 49000ZF" semester="Took Spring 2024" grade="A+" />, {" "}
                            <Course name="Discrete Mathematics" code="CS 18200" semester="Took Spring 2024" grade="A+" />, {" "}
                            <Course name="Programming in C" code="CS 24000" semester="Took Spring 2024" grade="A+" />, {" "}
                            <Course name="Computer Architecture" code="CS 25000" semester="Took Fall 2024" grade="A+" />, {" "}
                            <Course name="Data Structures" code="CS 25100" semester="Took Fall 2024" grade="A+" />, {" "}
                            <Course name="Statistical Methods" code="STAT 51100" semester="Took Fall 2024" grade="A" />, {" "}
                            <Course name="Competitive Programming I" code="CS 21100" semester="Took Spring 2024" grade="A+" />, {" "}
                            <Course name="Competitive Programming II" code="CS 31100" semester="Took Fall 2024" grade="P" />, {" "}
                            <Course name="Foundations of Deep Learning" code="CS 58700" semester="Took Spring 2025" grade="A" />, {" "}
                            <Course name="Data Mining & Machine Learning" code="CS 37300" semester="Took Spring 2025" grade="A" />, {" "}
                            <Course name="Introduction to Artificial Intelligence" code="CS 47100" semester="Took Spring 2025" grade="A+" />
                        </div>
                    </div>
                </div>
            </EducationEntry>
        </Timeline>
    );
}
