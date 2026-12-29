import type { NextConfig } from 'next';

const config: NextConfig = {
  // The picture-book library is a static site in public/storyloft.
  async redirects() {
    return [{ source: '/storyloft', destination: '/storyloft/index.html', permanent: false }];
  },
  async headers() {
    return [{ source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
    ] }];
  }
};
export default config;
