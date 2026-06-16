import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp", "image/avif"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ddgcftczqghgazsbzkmx.supabase.co",
      },
    ],
    // ТРЕБУЕТСЯ ДОБАВИТЬ: отключает стандартный дисковый кэш оптимизатора, 
    // чтобы избежать ошибок с правами доступа EACCES в контейнерах Timeweb
    unoptimized: true, 
  },
  async rewrites() {
    return [
      {
        source: '/apps/supabase/:path*',
        destination: 'https://ddgcftczqghgazsbzkmx.supabase.co/:path*',
      },
    ];
  },
};

export default nextConfig;