import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Xuất site tĩnh vào thư mục out/ (GitHub Pages chỉ host file tĩnh)
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
