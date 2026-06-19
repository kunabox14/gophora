/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  // Genera un servidor autocontenido en .next/standalone para self-hosting
  // (cPanel/Node, VPS, Docker). Vercel lo ignora y usa su propio runtime.
  output: "standalone",
};

export default nextConfig;
