import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        // Include 2x widths for the feed thumbnails and the sidebar portrait.
        imageSizes: [32, 48, 64, 96, 128, 160, 256, 384, 400],
        remotePatterns: [
            { protocol: "https", hostname: "pbs.twimg.com", pathname: "/media/**" },
            { protocol: "https", hostname: "pbs.twimg.com", pathname: "/*_thumb/**" },
        ],
    },
};

export default nextConfig;
