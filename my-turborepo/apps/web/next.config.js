/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@repo/copilot-kit-chat', '@repo/jsonforms-sdk'],
  webpack: (config, { isServer }) => {
    // Resolve .js imports to .tsx files for workspace packages
    config.resolve.extensionAlias = {
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.jsx': ['.tsx', '.jsx'],
    };
    
    // Ignore React Native packages when building for web
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        'react-native': 'react-native-web',
        '@react-native-community/datetimepicker': false,
      };
      
      // Ignore React Native modules
      config.resolve.fallback = {
        ...config.resolve.fallback,
        '@react-native-community/datetimepicker': false,
      };
    }
    
    return config;
  },
  turbopack: {},
};

export default nextConfig;
