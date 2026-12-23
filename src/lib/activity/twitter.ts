import { unstable_cache } from "next/cache";
import { parse } from "node-html-parser";
import { fetchPublicActivity } from "./fetch";
import { twitterProfile, twitterUser } from "./profiles";

const maxTweets = 3;

export interface Tweet {
    url: string;
    date: string;
    text: string;
    thumbnail?: string;
    mediaLabel?: string;
}

interface TimelineTweet {
    id_str: string;
    full_text: string;
    user: { screen_name: string };
    retweeted_status?: unknown;
    entities?: { urls?: { url: string; display_url: string }[] };
    extended_entities?: {
        media?: { url: string; type: string; media_url_https: string; ext_alt_text?: string | null }[];
    };
}

interface TimelineData {
    props?: { pageProps?: { timeline?: { entries?: { content?: { tweet?: TimelineTweet } }[] } } };
}

function toTweet({ id_str: id, full_text, entities, extended_entities }: TimelineTweet): Tweet {
    const media = extended_entities?.media ?? [];
    let text = full_text;
    for (const link of entities?.urls ?? []) text = text.replaceAll(link.url, link.display_url);
    for (const item of media) text = text.replaceAll(item.url, "");

    // X snowflake IDs encode the creation time in their high bits.
    const timestamp = Number(BigInt(id) >> BigInt(22)) + 1288834974657;
    const [preview] = media;
    return {
        url: `${twitterProfile}/status/${id}`,
        date: new Date(timestamp).toISOString(),
        // The timeline escapes HTML entities in tweet text.
        text: parse(text).text.trim(),
        thumbnail: preview?.media_url_https,
        mediaLabel: preview && (preview.type === "photo" ? preview.ext_alt_text || "Image" : "Video"),
    };
}

async function fetchTweets(): Promise<Tweet[]> {
    const response = await fetchPublicActivity(
        `https://syndication.twitter.com/srv/timeline-profile/screen-name/${twitterUser}`,
    );
    const data = parse(await response.text()).querySelector("#__NEXT_DATA__")?.rawText;
    if (!data) throw new Error("X timeline response has no embedded data");

    const { props }: TimelineData = JSON.parse(data);
    const tweets = (props?.pageProps?.timeline?.entries ?? []).flatMap(({ content }) => {
        const tweet = content?.tweet;
        return tweet && tweet.user.screen_name === twitterUser && !tweet.retweeted_status ? [toTweet(tweet)] : [];
    });

    // X reports a withheld timeline as a successful response with no entries.
    if (!tweets.length) throw new Error("X timeline response has no tweets");
    return tweets.sort((a, b) => b.date.localeCompare(a.date)).slice(0, maxTweets);
}

/**
 * Returns the latest tweets, newest first.
 *
 * Caching the parsed result, not just the response, keeps the last good tweets when a refresh fails.
 *
 * @throws {Error} If the timeline is unavailable and no earlier result is cached.
 */
export const getTweets = unstable_cache(fetchTweets, ["tweets", twitterUser], { revalidate: 1800 });
