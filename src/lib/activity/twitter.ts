import { parse } from "node-html-parser";
import { fetchPublicActivity } from "./fetch";
import { twitterProfile, twitterUser } from "./profiles";

export async function getTweets() {
    const response = await fetchPublicActivity(twitterProfile);
    const document = parse(await response.text());
    const prefix = `/${twitterUser}/status/`;
    const posts = document.querySelectorAll(`[data-href^="${prefix}"]`).flatMap(entry => {
        const id = entry.getAttribute("data-href")!.slice(prefix.length);
        if (!/^\d+$/.test(id)) return [];
        const article = entry.querySelector("article");
        if (!article) return [];

        const text = article.querySelector('[dir="auto"][lang]')?.text.trim() ?? "";
        const photo = article.querySelector('img[src^="https://pbs.twimg.com/media/"]');
        const video = article.querySelector('video[poster^="https://pbs.twimg.com/"]');
        const thumbnail = video?.getAttribute("poster") ?? photo?.getAttribute("src");
        if (!text && !thumbnail) return [];

        // X snowflake IDs encode the creation time in their high bits.
        const timestamp = Number(BigInt(id) >> BigInt(22)) + 1288834974657;
        return [{
            url: `${twitterProfile}/status/${id}`,
            date: new Date(timestamp).toISOString(),
            text,
            thumbnail,
            mediaLabel: video ? "Video" : photo?.getAttribute("alt"),
        }];
    });

    if (!posts.length) throw new Error("Public Twitter timeline unavailable");
    return posts.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
}
