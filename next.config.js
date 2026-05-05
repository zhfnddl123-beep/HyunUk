/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 정적 HTML로 내보내기
  trailingSlash: true, // URL 뒤에 항상 '/'를 붙여 경로 인식 오류 방지
  images: {
    unoptimized: true, // 정적 배포 시 이미지 최적화 오류 방지
  },
};

module.exports = nextConfig;