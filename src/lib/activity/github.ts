import { parse } from "node-html-parser";
import { fetchPublicActivity } from "./fetch";
import { githubUser } from "./profiles";

export async function getCalendar() {
    const response = await fetchPublicActivity(`https://github.com/users/${githubUser}/contributions`);
    const document = parse(await response.text());
    const summary = document.querySelector("#js-contribution-activity-description")?.text.trim().replace(/\s+/g, " ");
    const tooltips = new Map(document.querySelectorAll("tool-tip[for]").map(tooltip =>
        [tooltip.getAttribute("for"), tooltip.text.trim()],
    ));

    const days = document.querySelectorAll("td[data-date][data-level][data-ix]").map(cell => {
        const count = tooltips.get(cell.id)?.match(/^(No|[\d,]+) contributions?\b/i)?.[1];
        if (!count) throw new Error("Missing GitHub contribution count");

        return {
            date: cell.getAttribute("data-date")!,
            level: Number(cell.getAttribute("data-level")),
            week: Number(cell.getAttribute("data-ix")),
            count: count.toLowerCase() === "no" ? 0 : Number(count.replaceAll(",", "")),
        };
    }).sort((a, b) => a.date.localeCompare(b.date));

    if (!summary || !days.length) throw new Error("GitHub contribution calendar unavailable");
    return { summary, days };
}

interface CommitResult {
    sha: string;
    html_url: string;
    commit: { message: string; committer: { date: string } };
    repository: { full_name: string; private: boolean };
}

export async function getCommits() {
    const query = new URLSearchParams({
        q: `author:${githubUser} is:public`,
        sort: "committer-date",
        order: "desc",
        per_page: "30",
    });
    const response = await fetchPublicActivity(`https://api.github.com/search/commits?${query}`);
    const { items }: { items: CommitResult[] } = await response.json();
    const seen = new Set<string>();

    return items.filter(item => {
        if (item.repository.private || seen.has(item.sha)) return false;
        seen.add(item.sha);
        return true;
    }).slice(0, 12).map(item => ({
        url: item.html_url,
        repository: item.repository.full_name,
        subject: item.commit.message.split("\n")[0],
        date: item.commit.committer.date,
    }));
}
