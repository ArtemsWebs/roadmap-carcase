import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  rewrites: async () => {
    return [
      {
        source: '/projects/news',
        destination: 'http://localhost:3001/roadmap-project-news',
      },
      {
        source: '/roadmap-project-news/_next/:path*',
        destination: 'http://localhost:3001/roadmap-project-news/_next/:path*',
      },
    ];
  },
  /* config options here */
};

export default nextConfig;
