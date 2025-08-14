/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/orb-site",      // 👈 your repo name
  images: { unoptimized: true },
  trailingSlash: true
};
export default nextConfig;
