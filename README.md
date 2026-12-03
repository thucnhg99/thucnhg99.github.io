# Bộ phim cuộc đời — Nguyễn Hoàng Gia Thức (Next.js 16)

Slide thuyết trình cá nhân môn PDP102.03 (FPT Polytechnic), xây dựng bằng
**Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 3** và **Lucide React**.

## Yêu cầu
- Node.js >= 20.9 (khuyến nghị 22, xem `.nvmrc`)

## Chạy local
```bash
npm install
npm run dev
```
Mở `http://localhost:3000`, nhấn `F11` (hoặc nút Fullscreen) để trình chiếu.

## Build tĩnh
```bash
npm run build      # xuất ra thư mục out/
npm run typecheck
```

## Deploy lên GitHub Pages
1. Repo phải tên `giathuc.github.io` (user site, chạy ở root `/`, không cần `basePath`).
2. Settings -> Pages -> Source: **GitHub Actions**.
3. Push lên nhánh `main`, workflow `.github/workflows/deploy.yml` sẽ tự build và deploy.
