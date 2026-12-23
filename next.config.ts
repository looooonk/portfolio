import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        // Include the 2x width for the sidebar portrait.
        imageSizes: [32, 48, 64, 96, 128, 256, 384, 400],
    },
};

export default nextConfig;
