import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";

// RSC 组件 async 异步 为了 await先去 后端数据 
export default async function Page() {
  return (
    <div className="note--empty-state">
      <span className="note--empty-state-text">
        Click a note on the left to view something.
      </span>
    </div>
  )
}
