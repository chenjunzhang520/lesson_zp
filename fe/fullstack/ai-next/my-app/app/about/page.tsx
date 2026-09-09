import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, BookOpen } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export const metadata: Metadata = {
  title: "About Next.js",
  description: "了解 Next.js 全栈 React 框架的核心特性与优势",
};

const features = [
  {
    title: "App Router",
    description:
      "基于文件系统的新一代路由器，支持 React 最新特性，如 Server Components、Suspense 和 Server Functions。",
    icon: "⚡",
  },
  {
    title: "Server Components",
    description:
      "默认使用服务器组件，减少客户端 JavaScript 体积，提升页面加载性能与用户体验。",
    icon: "🖥️",
  },
  {
    title: "Server Functions",
    description:
      "通过 Server Actions 直接在组件中编写服务端逻辑，无需额外创建 API 路由。",
    icon: "🔧",
  },
  {
    title: "全栈能力",
    description:
      "Next.js 让你使用 React 组件构建 UI，同时扩展服务端能力，统一前后端开发体验。",
    icon: "🚀",
  },
  {
    title: "自动优化",
    description:
      "自动配置打包器与编译器，内置图片、字体、脚本优化，让你专注于产品开发。",
    icon: "✨",
  },
  {
    title: "两种路由",
    description:
      "同时支持 App Router（新）与 Pages Router（旧），可渐进式迁移现有项目。",
    icon: "🛣️",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-5xl flex-col items-center py-20 px-6 bg-white dark:bg-black sm:py-32 sm:px-16">
        {/* Logo 区域 */}
        <div className="flex flex-col items-center gap-6 text-center mb-16">
          <Image
            className="dark:invert h-8 w-auto"
            src="/next.svg"
            alt="Next.js logo"
            width={160}
            height={32}
            priority
          />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-black dark:text-zinc-50">
            关于 Next.js
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Next.js 是一个用于构建全栈 Web 应用的 React 框架。它在 React 组件的基础上，提供了额外的功能与优化，让你能够快速交付高质量的产品。
          </p>
        </div>

        {/* 介绍区域 */}
        <section className="w-full mb-16">
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="rounded-2xl border border-black/[.08] dark:border-white/[.145] p-8 bg-zinc-50/50 dark:bg-white/[.02]">
              <h2 className="text-xl font-semibold mb-3 text-black dark:text-zinc-50">
                什么是 Next.js？
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-7">
                Next.js 是由 Vercel 开发和维护的开源框架。它在 React 的基础上提供了路由、渲染、数据获取、缓存等全栈能力，让开发者能够使用熟悉的 React 语法构建生产级 Web 应用。
              </p>
            </div>
            <div className="rounded-2xl border border-black/[.08] dark:border-white/[.145] p-8 bg-zinc-50/50 dark:bg-white/[.02]">
              <h2 className="text-xl font-semibold mb-3 text-black dark:text-zinc-50">
                为什么选择 Next.js？
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-7">
                无论是个人开发者还是大型团队，Next.js 都能帮助你构建交互性强、动态且高性能的 React 应用。它自动化了大量底层配置工作，让你可以专注于创造业务价值。
              </p>
            </div>
          </div>
        </section>

        {/* 特性卡片 */}
        <section className="w-full mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center text-black dark:text-zinc-50">
            核心特性
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-black/[.08] dark:border-white/[.145] p-6 transition-all hover:border-transparent hover:bg-black/[.04] dark:hover:bg-white/[.08]"
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2 text-black dark:text-zinc-50">
                  {feature.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-6">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 路由说明 */}
        <section className="w-full mb-16">
          <div className="rounded-2xl bg-gradient-to-br from-zinc-100 to-zinc-50 dark:from-white/[.08] dark:to-white/[.02] p-8 sm:p-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-black dark:text-zinc-50">
              App Router vs Pages Router
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-6 leading-7">
              Next.js 提供了两种路由方案，你可以根据项目需求选择合适的方式：
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl bg-white dark:bg-black/40 p-6 border border-black/[.06] dark:border-white/[.1]">
                <div className="inline-flex items-center rounded-full bg-black dark:bg-white px-3 py-1 text-xs font-medium text-white dark:text-black mb-3">
                  推荐 · App Router
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 leading-6">
                  新一代路由器，支持 Server Components、Suspense、Server Functions 等 React 最新特性。内置 React Canary 版本，包含 React 19 的所有稳定更新。
                </p>
              </div>
              <div className="rounded-xl bg-white dark:bg-black/40 p-6 border border-black/[.06] dark:border-white/[.1]">
                <div className="inline-flex items-center rounded-full border border-black/[.15] dark:border-white/[.2] px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-3">
                  Pages Router
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 leading-6">
                  经典路由器，仍然受支持并持续改进。使用项目 <code className="font-mono text-[0.9em] bg-zinc-100 dark:bg-white/[.1] rounded px-1.5 py-0.5">package.json</code> 中安装的 React 版本，兼容性更强。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 资源链接 */}
        <section className="w-full">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-black dark:text-zinc-50">
            学习资源
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row justify-center sm:gap-4">
            <Button asChild size="lg">
              <a
                href="https://nextjs.org/docs?utm_source=create-next-app"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="dark:invert h-[14px] w-4"
                  src="/vercel.svg"
                  alt="Vercel"
                  width={16}
                  height={14}
                />
                查看官方文档
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href="https://nextjs.org/learn?utm_source=create-next-app"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GraduationCap className="h-4 w-4" />
                进入学习中心
                <BookOpen className="h-3.5 w-3.5 ml-0.5" />
              </a>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
