import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/app/components/ui/button";

type Section = {
  heading: string;
  paragraphs: string[];
  code?: string;
};

type BlogPostDetail = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  categoryColor: string;
  author: {
    name: string;
    title: string;
    initials: string;
  };
  tags: string[];
  sections: Section[];
};

const blogPostsDetail: BlogPostDetail[] = [
  {
    slug: "nextjs-app-router-guide",
    title: "Next.js App Router 完全指南",
    description:
      "深入探索 Next.js 新一代 App Router，了解 Server Components、Server Functions、Suspense 等核心概念，以及如何从零构建一个现代化全栈应用。",
    date: "2026年8月15日",
    readTime: "12 分钟阅读",
    category: "Next.js",
    categoryColor:
      "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    author: {
      name: "张伟",
      title: "前端架构师 · 8 年经验",
      initials: "ZW",
    },
    tags: ["Next.js", "App Router", "Server Components"],
    sections: [
      {
        heading: "1. 什么是 App Router",
        paragraphs: [
          "App Router 是 Next.js 在 13.x 版本引入的新一代文件系统路由器。与传统的 Pages Router 不同，App Router 基于 React 的最新特性构建，原生支持 Server Components、Suspense 和 Server Functions，让你能够构建性能更强、代码组织更清晰的全栈应用。",
          "它以 app 目录作为根入口，目录名直接映射到 URL 路径，每个路由段通过目录嵌套来表示，同时支持 layout.tsx 共享布局、page.tsx 页面组件、loading.tsx 加载态、error.tsx 错误边界等特殊文件，极大地降低了复杂场景下的样板代码。",
        ],
      },
      {
        heading: "2. Server Components 与 Client Components",
        paragraphs: [
          "App Router 默认所有组件都是 Server Components，即在服务器端渲染并返回纯 HTML，客户端不会下载这些组件的 JavaScript 代码。这带来了两大好处：包体积显著减小，首屏加载更快；同时组件可以直接读取数据库、调用文件系统、访问环境变量等服务端能力。",
          "当你需要使用浏览器 API 或 React Hooks（useState、useEffect 等）时，只需在文件顶部添加 \"use client\" 指令，该组件及其所有子组件就会以 Client Components 模式运行。合理搭配两者，是 App Router 性能优化的关键。",
        ],
        code: `// app/page.tsx — 默认 Server Component
import db from "@/lib/db";

export default async function Page() {
  // 直接在组件中访问数据库
  const users = await db.user.findMany();
  return <UserList users={users} />;
}

// app/components/Counter.tsx — Client Component
"use client";
import { useState } from "react";

export default function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}`,
      },
      {
        heading: "3. Server Functions：统一前后端",
        paragraphs: [
          "Server Functions（以前叫 Server Actions）是 App Router 的另一个杀手级功能：通过在函数顶部添加 \"use server\" 指令，就可以直接在 React 组件内定义可从客户端调用的服务端函数，无需再手工编写 API 路由。",
          "这让你可以把表单提交、数据增删改查等逻辑直接封装在组件或独立模块中，Next.js 会自动生成对应的类型安全的调用接口，并自动处理序列化、CSRF 保护、错误传递等底层细节。",
        ],
        code: `"use server";

import { revalidatePath } from "next/cache";
import db from "@/lib/db";

export async function createPost(formData: FormData) {
  const title = String(formData.get("title"));
  const content = String(formData.get("content"));

  await db.post.create({ data: { title, content } });
  revalidatePath("/blog"); // 清除缓存，刷新列表
}`,
      },
      {
        heading: "4. 推荐的迁移路径",
        paragraphs: [
          "对于既有 Pages Router 的项目，建议不要一次性全量迁移。可以保留 pages 目录的同时新增 app 目录，按路由段逐个迁移：例如先把 /blog 迁移到 app/blog/page.tsx，再迁移 /about，最后迁移首页。",
          "迁移前务必阅读 Next.js 官方迁移指南，特别注意数据获取方式的差异（getServerSideProps vs 异步组件）、getStaticPaths 与 generateStaticParams 的对应关系，以及 SEO metadata 从 next/head 到 export const metadata 的变化。",
        ],
      },
    ],
  },
  {
    slug: "react-19-new-features",
    title: "React 19 新特性深度解析",
    description:
      "从 use() Hook 到 Server Functions，从 Actions 到新的 Ref 转发机制，带你一览 React 19 带来的所有重磅更新与实际用法。",
    date: "2026年8月1日",
    readTime: "15 分钟阅读",
    category: "React",
    categoryColor:
      "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300",
    author: {
      name: "李娜",
      title: "高级前端工程师 · React 贡献者",
      initials: "LN",
    },
    tags: ["React", "React 19", "Hooks"],
    sections: [
      {
        heading: "1. 新的 use() Hook",
        paragraphs: [
          "React 19 新增了内置的 use() Hook，它可以在组件或 Hook 中直接「使用」一个 Promise 或 Context，并且支持在循环和条件语句中调用——这是传统 Hooks（useContext/useEffect）做不到的。当 Promise 未 resolve 时，React 会自动 Suspense 挂起当前组件。",
          "这意味着你不再需要搭配 useEffect + useState 手动拉取数据，也不需要把 useContext 写在顶层。配合 Suspense Boundary，数据流会变得非常自然。",
        ],
        code: `import { use, Suspense } from "react";

function Comments({ postId }) {
  // 直接在组件中「使用」Promise，自动与 Suspense 协作
  const comments = use(fetchComments(postId));
  return comments.map((c) => <div key={c.id}>{c.body}</div>);
}

function PostPage({ postId }) {
  return (
    <Suspense fallback={<p>加载评论中...</p>}>
      <Comments postId={postId} />
    </Suspense>
  );
}`,
      },
      {
        heading: "2. Actions 与表单处理",
        paragraphs: [
          "React 19 引入了 Actions 的概念：可以向 DOM 元素（例如 <form>）传入一个异步函数，React 会自动管理提交的生命周期——通过 useFormStatus 可以获取正在提交的状态，useOptimistic 则能做乐观更新。",
          "结合 Server Functions，表单处理的代码量骤减：不再需要受控组件 + onSubmit + 状态管理三件套，而是直接把 async 函数挂到 <form action={...}> 上。",
        ],
        code: `function UpdateName() {
  const [name, setName] = useState("");
  const [error, setError] = useState(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = () => {
    startTransition(async () => {
      const err = await updateName(name);
      if (err) setError(err);
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button disabled={isPending}>更新</button>
      {error && <p>{error}</p>}
    </form>
  );
}`,
      },
      {
        heading: "3. Ref 转发的新写法",
        paragraphs: [
          "在 React 19 中，forwardRef 不再是必需品。函数组件现在可以直接接收 ref 作为第二个参数，从而让组件 API 更简洁、HOC 嵌套更少。",
          "此外，useRef 返回的对象现在会直接把值暴漏在 ref.current 上，并且支持在 ref 上传入 cleanup 函数。这对于管理第三方 DOM 库和管理订阅都非常实用。",
        ],
        code: `// React 19：组件直接接收 ref
function MyInput(props, ref) {
  return (
    <input
      ref={ref}
      {...props}
      className="rounded border border-zinc-300 px-3 py-2"
    />
  );
}

// 使用者代码无任何变化
<MyInput ref={inputRef} placeholder="Type here" />;`,
      },
      {
        heading: "4. 升级路径与注意事项",
        paragraphs: [
          "升级到 React 19 前，建议先运行官方 codemod（npx react-codemod@latest）处理废弃 API，例如 ReactDOM.render、unmountComponentAtNode、renderToNodeStream 等。然后检查第三方库的兼容性，特别是 UI 组件库和状态管理库。",
          "对于 Next.js 用户，可以直接升级到最新的 Next.js 16+，其 App Router 已经内置了 React Canary 版本（包含 React 19 的稳定特性），无需单独修改 package.json 中的 React 版本。",
        ],
      },
    ],
  },
];

// 根据 slug 查找文章
function getPostBySlug(slug: string) {
  return blogPostsDetail.find((post) => post.slug === slug);
}

// 生成静态参数（可选，用于构建时预渲染）
export function generateStaticParams() {
  return blogPostsDetail.map((post) => ({ slug: post.slug }));
}

// 生成动态 metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {
      title: "文章未找到",
      description: "您访问的文章不存在或已被移除。",
    };
  }
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <article className="flex flex-1 w-full max-w-3xl flex-col py-16 px-6 bg-white dark:bg-black sm:py-24 sm:px-8">
        {/* 返回按钮 */}
        <Button asChild variant="ghost" size="sm" className="w-fit mb-10 px-2 -ml-2">
          <Link href="/blog">
            <ArrowLeft className="h-4 w-4" />
            返回 Blog 列表
          </Link>
        </Button>

        {/* 文章头部 */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${post.categoryColor}`}
            >
              {post.category}
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-500">
              {post.date}
            </span>
            <span className="text-xs text-zinc-400 dark:text-zinc-600">·</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-500">
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-black dark:text-zinc-50 mb-5">
            {post.title}
          </h1>

          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400 mb-8">
            {post.description}
          </p>

          <div className="flex items-center gap-4 pb-8 border-b border-black/[.08] dark:border-white/[.145]">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-zinc-300 to-zinc-500 dark:from-zinc-600 dark:to-zinc-800 text-sm font-bold text-white">
              {post.author.initials}
            </div>
            <div>
              <div className="text-sm font-semibold text-black dark:text-zinc-50">
                {post.author.name}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-500">
                {post.author.title}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-8">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-md bg-zinc-100 dark:bg-white/[.06] px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* 正文内容 */}
        <div className="space-y-12">
          {post.sections.map((section, idx) => (
            <section key={idx}>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-zinc-50 mb-5">
                {section.heading}
              </h2>
              <div className="space-y-5">
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base sm:text-lg leading-8 text-zinc-700 dark:text-zinc-300"
                  >
                    {p}
                  </p>
                ))}
              </div>
              {section.code && (
                <pre className="mt-6 overflow-x-auto rounded-xl bg-zinc-900 dark:bg-black p-5 sm:p-6 border border-zinc-800">
                  <code className="block font-mono text-xs sm:text-sm leading-6 text-zinc-100 whitespace-pre">
                    {section.code}
                  </code>
                </pre>
              )}
            </section>
          ))}
        </div>

        {/* 文章底部导航 */}
        <footer className="mt-20 pt-10 border-t border-black/[.08] dark:border-white/[.145]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-500 mb-1">
                喜欢这篇文章？
              </div>
              <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                可以继续浏览其他文章
              </div>
            </div>
            <Button asChild size="default">
              <Link href="/blog">
                查看全部文章
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </footer>
      </article>
    </div>
  );
}
