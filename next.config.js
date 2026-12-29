/** @type {import('next').NextConfig} */
const nextConfig = {
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
    turbopack: {
        root: __dirname,
    },
    async rewrites() {
        return [
            {
                source: '/api/:path*',
                destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/:path*`,
            },
        ];
    },
};

module.exports = nextConfig;
