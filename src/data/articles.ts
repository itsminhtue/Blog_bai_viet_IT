import { Article } from "@/types/article";

export const articles: Article[] = [
  {
    id: "1",
    title: "Understanding Server Components",
    slug: "understanding-server-components",
    excerpt: "Tổng quan về Server Components trong Next.js App Router...",
    tags: ["nextjs", "server-components"],
    date: "2025-09-30T09:00:00.000Z",
    content:
      "Server Components cho phép render trên server, giảm bundle client..." +
      " Ưu điểm: performance, data-fetching đơn giản hơn, v.v..."
  },
  {
    id: "2",
    title: "Client Components and Interactivity",
    slug: "client-components-and-interactivity",
    excerpt: "Khi nào cần client component để có interactivity...",
    tags: ["react", "client-components"],
    date: "2025-09-28T10:00:00.000Z",
    content:
      "Client Components dùng cho interactivity: event handlers, useState..." +
      " Cần thêm 'use client' ở đầu file..."
  },
  {
    id: "3",
    title: "TailwindCSS Tips for Clean UI",
    slug: "tailwindcss-tips",
    excerpt: "Một số patterns Tailwind giúp code gọn hơn...",
    tags: ["tailwind", "ui"],
    date: "2025-09-25T08:00:00.000Z",
    content:
      "Sử dụng utility-first, nhóm lớp theo block, tránh lặp lại..." +
      " Dùng @apply trong layer components nếu cần."
  },
  {
    id: "4",
    title: "TypeScript Types for Props",
    slug: "typescript-props-patterns",
    excerpt: "Khai báo interface/type cho props chuẩn mực...",
    tags: ["typescript"],
    date: "2025-09-20T08:00:00.000Z",
    content:
      "Định nghĩa Props với interface, dùng Partial/Readonly khi phù hợp..." +
      " Tránh any, dùng union types, literal types."
  },
  {
    id: "5",
    title: "SEO with generateMetadata",
    slug: "seo-with-generate-metadata",
    excerpt: "Tận dụng generateMetadata để set title/description.",
    tags: ["nextjs", "seo"],
    date: "2025-09-18T08:00:00.000Z",
    content:
      "generateMetadata chạy trên server, có thể đọc dữ liệu để tạo title..." +
      " Giúp tăng SEO và chia sẻ link đẹp."
  },
  {
    id: "6",
    title: "Routing Patterns in App Router",
    slug: "routing-patterns-app-router",
    excerpt: "Dynamic route, nested route, và conventions cần nhớ.",
    tags: ["nextjs", "routing"],
    date: "2025-09-10T08:00:00.000Z",
    content:
      "Thư mục 'app' dùng folder để định nghĩa route..." +
      " Dynamic segments qua [slug], catch-all qua [...slug]."
  }
];


