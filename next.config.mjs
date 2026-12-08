/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Ảnh chụp giao diện có nhiều chữ nhỏ: mức nén mặc định 75 làm chữ bị nhòe.
    qualities: [75, 90],
  },
  experimental: {
    // Tắt bộ nhớ đệm biên dịch của `next dev` (bật mặc định từ Next 16.1):
    // trên máy này nó giữ lại CSS cũ ngay cả sau khi khởi động lại server.
    turbopackFileSystemCacheForDev: false,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
