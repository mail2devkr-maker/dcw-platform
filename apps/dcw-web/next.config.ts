import type { NextConfig } from "next";
import { nextHeaderSource } from "@dcw/config/headers";

const nextConfig: NextConfig = {
  transpilePackages: ["@dcw/brand", "@dcw/config"],
  poweredByHeader: false,
  async redirects() {
    // Posts shared before the image became a static file still ask for this address.
    return [{ source: "/opengraph-image", destination: "/share.jpg", permanent: true }];
  },
  async headers() {
    return nextHeaderSource();
  },
};

export default nextConfig;
