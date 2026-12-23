import { twitterProfile } from "./profiles";
import type { Tweet } from "./twitter";

/** Tweets captured on December 15, 2026, shown when X is unavailable and nothing newer is cached. */
export const savedTweets: Tweet[] = [
    {
        url: `${twitterProfile}/status/2130017893169684579`,
        date: "2026-12-07T19:13:34.207Z",
        text: "How does my dot even make these kind of mistakes lol\n\nLike I can't think of a harness/system around Dot that would make a Sol/Astra level system make these errors... maybe ultra-long context? idk",
        thumbnail: "https://pbs.twimg.com/media/HY9X-9QWQAE0Apd?format=jpg&name=large",
        mediaLabel: "Image",
    },
    {
        url: `${twitterProfile}/status/2125649769385033897`,
        date: "2026-11-25T17:56:12.341Z",
        text: "LaTeX rendering in a agent CLI? 🤔\n\n(kitty graphics protocol)",
        thumbnail: "https://pbs.twimg.com/media/HX_TAF7WIAA7gA2?format=jpg&name=large",
        mediaLabel: "Image",
    },
    {
        url: `${twitterProfile}/status/2116686884323627237`,
        date: "2026-11-01T00:20:54.020Z",
        text: "stupidest thing i've made yet, but here's bad apple on qwen3-4b",
        thumbnail: "https://pbs.twimg.com/amplify_video_thumb/2116686803130277888/img/qhjOdmbPj1UrA8Cq?format=jpg&name=medium",
        mediaLabel: "Video",
    },
];
