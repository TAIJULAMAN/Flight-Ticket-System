import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "",
  reactStrictMode: false,
};

export default nextConfig;
