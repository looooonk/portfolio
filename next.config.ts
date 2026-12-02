import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            { protocol: "https", hostname: "pbs.twimg.com", pathname: "/media/**" },
            { protocol: "https", hostname: "pbs.twimg.com", pathname: "/*_thumb/**" },
        ],
    },
};

export default nextConfig;
