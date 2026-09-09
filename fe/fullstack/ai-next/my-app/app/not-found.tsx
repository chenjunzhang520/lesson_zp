import Link from "next/link";
import { Home, Info, Link as LinkIcon } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
      <main className="flex flex-col items-center justify-center text-center px-6 py-20">
        {/* 404 大数字 */}
        <div className="relative mb-6">
          <h1 className="text-[120px] sm:text-[180px] font-black tracking-tighter leading-none bg-gradient-to-br from-zinc-900 via-zinc-700 to-zinc-400 dark:from-zinc-50 dark:via-zinc-300 dark:to-zinc-600 bg-clip-text text-transparent select-none">
            404
          </h1>
          <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-8 rotate-12">
            <span className="inline-flex items-center rounded-full bg-yellow-100 dark:bg-yellow-500/20 px-3 py-1 text-xs sm:text-sm font-semibold text-yellow-800 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-500/30">
              Oops!
            </span>
          </div>
        </div>

        {/* 标题和描述 */}
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-zinc-50 mb-4">
          页面走丢了
        </h2>
        <p className="max-w-md text-base sm:text-lg leading-7 text-zinc-600 dark:text-zinc-400 mb-10">
          抱歉，您访问的页面不存在或已被移除。请检查 URL 是否正确，或返回首页继续浏览。
        </p>

        {/* 操作按钮 */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Button asChild size="lg">
            <Link href="/">
              <Home className="h-4 w-4" />
              返回首页
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/about">
              <Info className="h-4 w-4" />
              了解 Next.js
            </Link>
          </Button>
        </div>

        {/* 底部搜索提示 */}
        <div className="mt-16 pt-10 border-t border-border w-full max-w-md">
          <p className="text-sm text-muted-foreground mb-3">试试这些常用页面？</p>
          <div className="flex flex-wrap justify-center gap-2">
            <Button asChild variant="secondary" size="sm">
              <Link href="/">
                <LinkIcon className="h-3.5 w-3.5" />/ 首页
              </Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link href="/about">
                <LinkIcon className="h-3.5 w-3.5" />/about 关于
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
