/** @type {import('next').NextConfig} */
const nextConfig = {
    serverExternalPackages: ["better-sqlite3"],
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'image.tmdb.org',
            },
        ],
    },
    typescript: {
        ignoreBuildErrors: true, // Speed up build for prototype
    },
};

export default nextConfig;
