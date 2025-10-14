import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'api.void-inc.ru',
                pathname: '/picture/**',
            },
            {
                hostname: 'images.unsplash.com'
            }
        ],
    },
};

export default nextConfig;
