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
                destination: `${process.env.BACKEND_URL || 'http://localhost:4000'}/api/:path*`,
            },
        ];
    },
};

module.exports = nextConfig;
