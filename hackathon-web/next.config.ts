import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '188.134.69.242',
                port: '8000',
                pathname: '/picture/**',
            },
            {
                hostname: 'images.unsplash.com'
            }
        ],
    },
};

export default nextConfig;
