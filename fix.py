#!/usr/bin/env python3
"""
fix_project.py - sửa giathuc-movie-nextjs để build/dev ổn định và deploy được
lên GitHub Pages (giathuc.github.io).

Cách dùng (chạy trong thư mục gốc project, nơi có package.json):
    python fix_project.py
    npm install        # cập nhật package-lock.json
    npm run build      # kiểm tra, kết quả nằm ở thư mục out/

Script idempotent: chạy lại nhiều lần vẫn an toàn.
"""
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path.cwd()
changed = []


def need(path: str) -> Path:
    p = ROOT / path
    if not p.exists():
        sys.exit(f"[LỖI] Không thấy {path}. Hãy chạy script ở thư mục gốc project.")
    return p


def write(path: str, content: str, only_if_missing: bool = False):
    p = ROOT / path
    if only_if_missing and p.exists():
        print(f"  = giữ nguyên {path} (đã tồn tại)")
        return
    p.parent.mkdir(parents=True, exist_ok=True)
    old = p.read_text(encoding="utf-8") if p.exists() else None
    if old == content:
        print(f"  = không đổi  {path}")
        return
    p.write_text(content, encoding="utf-8", newline="\n")
    changed.append(path)
    print(f"  + đã ghi     {path}")


# --------------------------------------------------------------------------
# 1. next.config.ts: bật static export cho GitHub Pages
# --------------------------------------------------------------------------
need("package.json")
write(
    "next.config.ts",
    '''import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Xuất site tĩnh vào thư mục out/ (GitHub Pages chỉ host file tĩnh)
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
''',
)

# --------------------------------------------------------------------------
# 2. layout.tsx: bỏ next/font/google (đang là dead code + phụ thuộc mạng)
# --------------------------------------------------------------------------
layout = need("app/layout.tsx").read_text(encoding="utf-8")
if "next/font/google" in layout:
    layout = re.sub(r'import \{[^}]*\} from "next/font/google";\r?\n', "", layout)
    layout = re.sub(r"const (inter|mono) = [^\n]*\r?\n", "", layout)
    layout = layout.replace(
        '<html lang="vi" className={`${inter.variable} ${mono.variable}`}>',
        '<html lang="vi">',
    )
    assert "next/font" not in layout and "inter." not in layout, "layout.tsx patch lỗi"
    write("app/layout.tsx", layout.replace("\r\n", "\n"))
else:
    print("  = không đổi  app/layout.tsx (đã bỏ Google Fonts)")

# --------------------------------------------------------------------------
# 3. package.json: sửa scripts (next lint đã bị gỡ ở Next 16), thêm engines
# --------------------------------------------------------------------------
pkg_path = need("package.json")
pkg = json.loads(pkg_path.read_text(encoding="utf-8"))
pkg["scripts"] = {
    "dev": "next dev",
    "build": "next build",
    "typecheck": "tsc --noEmit",
}
pkg["engines"] = {"node": ">=20.9.0"}
write("package.json", json.dumps(pkg, indent=2, ensure_ascii=False) + "\n")

# --------------------------------------------------------------------------
# 4. tsconfig.json: dùng cấu hình Next 16 tự sinh (tránh bị sửa mỗi lần build)
# --------------------------------------------------------------------------
ts_path = need("tsconfig.json")
ts = json.loads(ts_path.read_text(encoding="utf-8"))
ts["compilerOptions"]["jsx"] = "react-jsx"
inc = ts.get("include", [])
if ".next/dev/types/**/*.ts" not in inc:
    inc.append(".next/dev/types/**/*.ts")
ts["include"] = inc
write("tsconfig.json", json.dumps(ts, indent=2) + "\n")

# --------------------------------------------------------------------------
# 5. Các file hạ tầng còn thiếu
# --------------------------------------------------------------------------
write(
    ".gitignore",
    """# dependencies
node_modules/

# next.js
.next/
out/
next-env.d.ts
AGENTS.md

# misc
*.tsbuildinfo
.DS_Store
.env*
npm-debug.log*
""",
    only_if_missing=True,
)

write(".nvmrc", "22\n", only_if_missing=True)

# Không cho GitHub Pages chạy Jekyll (Jekyll bỏ qua thư mục _next/)
write("public/.nojekyll", "", only_if_missing=True)

write(
    "app/icon.svg",
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0f172a"/>
  <path d="M24 18l22 14-22 14z" fill="#38bdf8"/>
</svg>
""",
    only_if_missing=True,
)

write(
    ".github/workflows/deploy.yml",
    """name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - run: npm ci
      - run: npm run typecheck
      - run: npm run build

      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: out

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
""",
)

write(
    "README.md",
    """# Bộ phim cuộc đời — Nguyễn Hoàng Gia Thức (Next.js 16)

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
""",
)

# --------------------------------------------------------------------------
# 6. Dọn cache build cũ có thể gây lỗi lạ khi đổi phiên bản Next
# --------------------------------------------------------------------------
nxt = ROOT / ".next"
if nxt.exists():
    shutil.rmtree(nxt, ignore_errors=True)
    print("  - đã xóa cache .next/")

print()
print(f"Hoàn tất: {len(changed)} file được thay đổi.")
print("Bước tiếp theo:  npm install  &&  npm run build")