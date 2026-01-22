/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@repo/copilot-kit-chat'],
  webpack: (config) => {
    // Resolve .js imports to .tsx files for workspace packages
    config.resolve.extensionAlias = {
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.jsx': ['.tsx', '.jsx'],
    };
    return config;
  },
  turbopack: {},
};

export default nextConfig;
