import type { NextConfig } from "next";
import withSerwistInit from "@serwist/next";

const withSerwist = withSerwistInit({
    swSrc: "src/app/sw.ts", // Path to your service worker source
    swDest: "public/sw.js", // Where the built service worker will be placed
    cacheOnNavigation: true,
    additionalPrecacheEntries: ["/offline"], // Optional: pages to precache
    disable: process.env.NODE_ENV === "development", // Disable in development
});

const nextConfig: NextConfig = {
  /* config options here */
};

export default withSerwist(nextConfig);
