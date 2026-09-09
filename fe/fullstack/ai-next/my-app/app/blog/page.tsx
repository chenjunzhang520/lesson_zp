import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export const metadata: Metadata = {
  title: "Blog",
  description: "关于 Next.js 与前端开发的技术文章",
};

type BlogPost = {
  id: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  categoryColor: string;
  coverImage: string;
  tags: string[];
};

const blogPosts: BlogPost[] = [
  {
    id: "nextjs-app-router-guide",
    title: "Next.js App Router 完全指南",
    description:
      "深入探索 Next.js 新一代 App Router，了解 Server Components、Server Functions、Suspense 等核心概念，以及如何从零构建一个现代化全栈应用。",
    date: "2026年8月15日",
    readTime: "12 分钟阅读",
    category: "Next.js",
    categoryColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    coverImage:
      "全面掌握 App Router 的文件系统路由、嵌套布局、数据获取策略与缓存机制，让你的 React 应用性能再上一个台阶。",
    tags: ["Next.js", "App Router", "Server Components"],
  },
  {
    id: "react-19-new-features",
    title: "React 19 新特性深度解析",
    description:
      "从 use() Hook 到 Server Functions，从 Actions 到新的 Ref 转发机制，带你一览 React 19 带来的所有重磅更新与实际用法。",
    date: "2026年8月1日",
    readTime: "15 分钟阅读",
    category: "React",
    categoryColor: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300",
    coverImage:
      "配合大量代码示例，理解 React 19 的设计理念变化，并学会如何在现有项目中平滑升级与使用这些新能力。",
    tags: ["React", "React 19", "Hooks"],
  },
];

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-black/[.08] dark:border-white/[.145] bg-white dark:bg-black transition-all hover:border-transparent hover:shadow-xl hover:shadow-black/[.06] dark:hover:shadow-white/[.04]">
      {/* 封面区域 */}
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-white/[.06] dark:to-white/[.02]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3 px-6 text-center">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${post.categoryColor}`}
            >
              {post.category}
            </span>
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 line-clamp-2 max-w-xs">
              {post.coverImage}
            </p>
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {/* 元信息 */}
        <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-500 mb-3">
          <time>{post.date}</time>
          <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-600" />
          <span>{post.readTime}</span>
        </div>

        {/* 标题 */}
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-black dark:text-zinc-50 mb-3 leading-snug group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">
          {post.title}
        </h3>

        {/* 描述 */}
        <p className="flex-1 text-base text-zinc-600 dark:text-zinc-400 leading-7 mb-5">
          {post.description}
        </p>

        {/* 标签 */}
        <div className="flex flex-wrap gap-2 mb-5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-md bg-zinc-100 dark:bg-white/[.06] px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* 阅读按钮 */}
        <Button asChild variant="link" className="w-fit p-0 h-auto text-sm">
          <Link href={`/blog/${post.id}`} className="group/btn">
            阅读全文
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </Link>
        </Button>
      </div>
    </article>
  );
}

export default function BlogPage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-6xl flex-col items-center py-20 px-6 bg-white dark:bg-black sm:py-28 sm:px-16">
        {/* 页面头部 */}
        <header className="w-full text-center mb-14">
          <span className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-white/[.06] px-4 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-6">
            <span className="mr-1.5">📝</span> Blog
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-black dark:text-zinc-50 mb-5">
            技术文章
          </h1>
          <p className="max-w-2xl mx-auto text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            分享 Next.js、React 以及现代前端开发的最佳实践与深度解析，助你构建更快、更好的 Web 应用。
          </p>
        </header>

        {/* 文章统计 */}
        <div className="w-full grid grid-cols-3 gap-4 mb-12 max-w-xl">
          <div className="text-center p-4 rounded-xl bg-zinc-50 dark:bg-white/[.03] border border-black/[.06] dark:border-white/[.08]">
            <div className="text-2xl font-bold text-black dark:text-zinc-50">2</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">文章总数</div>
          </div>
          <div className="text-center p-4 rounded-xl bg-zinc-50 dark:bg-white/[.03] border border-black/[.06] dark:border-white/[.08]">
            <div className="text-2xl font-bold text-black dark:text-zinc-50">2</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">分类标签</div>
          </div>
          <div className="text-center p-4 rounded-xl bg-zinc-50 dark:bg-white/[.03] border border-black/[.06] dark:border-white/[.08]">
            <div className="text-2xl font-bold text-black dark:text-zinc-50">27</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">分钟阅读</div>
          </div>
        </div>

        {/* Blog 卡片列表 */}
        <div className="w-full grid gap-8 md:grid-cols-2">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {/* 返回首页 */}
        <div className="mt-16 text-center">
          <Button asChild variant="ghost" size="sm">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              返回首页
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
