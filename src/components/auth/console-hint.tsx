"use client";

/** 对照浏览器控制台常见红字的说明（非错误组件，仅文档提示） */
export function ConsoleHint() {
  return (
    <details className="rounded-xl border border-zinc-800 bg-zinc-900/40 text-sm text-zinc-400">
      <summary className="cursor-pointer px-4 py-3 text-zinc-300">
        控制台红字说明（Cannot redefine ethereum 等）
      </summary>
      <ul className="list-inside list-disc space-y-2 border-t border-zinc-800 px-4 py-3">
        <li>
          <strong className="text-zinc-300">Cannot redefine property: ethereum</strong>
          ：多个钱包插件（MetaMask + OKX + Phantom）同时注入。请只保留一个，或用无痕窗口仅装
          MetaMask。
        </li>
        <li>
          <strong className="text-zinc-300">read only property solana</strong>
          ：Phantom 等 Solana 钱包与页面冲突。已配置仅以太坊；仍建议暂时禁用 Phantom 扩展。
        </li>
        <li>
          <strong className="text-zinc-300">auth.privy.io cross-origin</strong>
          ：钱包插件脚本访问 Privy 登录框，多为插件引起，一般不影响登录，可忽略或换干净浏览器。
        </li>
        <li>
          <strong className="text-zinc-300">embedded-wallets Invalid JSON</strong>
          ：嵌入式钱包通信噪音。默认已关闭嵌入式钱包；需要时在 .env.local 设{" "}
          <code>NEXT_PUBLIC_PRIVY_EMBEDDED_WALLET=true</code>。
        </li>
      </ul>
    </details>
  );
}
