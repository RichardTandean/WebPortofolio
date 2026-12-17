import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // The site used to be five pages. Old links land on the matching section.
  async redirects() {
    return [
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/skills", destination: "/#about", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
