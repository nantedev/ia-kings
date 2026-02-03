/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "img.freepik.com",
            },
            {
                protocol: "https",
                hostname: "burgeraddict.fr",
            },
            {
                protocol: "https",
                hostname: "www.yabio.fr",
            },
            {
                protocol: "https",
                hostname: "cache.marieclaire.fr",
            },
            {
                protocol: "https",
                hostname: "upload.wikimedia.org",
            },
            {
                protocol: "https",
                hostname: "www.tastingtable.com",
            },
            {
                protocol: "https",
                hostname: "www.yabio.fr",
            },
            {
                protocol: "https",
                hostname: "www.yabio.fr",
            },
        ],
    },
}

module.exports = nextConfig
