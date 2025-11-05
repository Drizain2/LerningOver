import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
module.exports ={
    images: {
        remotePatterns: [
          {
            protocol: 'https',
            hostname: 'static.photos',
            // port: '',
            // pathname: 'technology/1200x630/42',
          },
        ],
      },
}
