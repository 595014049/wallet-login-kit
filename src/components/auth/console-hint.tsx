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
        <li>
          <strong className="text-zinc-300">Twitter Authentication failed（401/500）</strong>
          ：见下方「X / Twitter 登录配置」；与 providers.tsx 代码无关，是 Privy + X 开发者后台未配齐。
        </li>
      </ul>
      <div className="mt-4 space-y-2 border-t border-zinc-800 pt-4 text-zinc-400">
        <p className="font-medium text-zinc-200">X / Twitter 登录配置（解决 401/500）</p>
        <ol className="list-inside list-decimal space-y-1">
          <li>
            Privy → <strong>User management → Authentication</strong> → Socials → 打开{" "}
            <strong>Twitter</strong>（可先用 Privy 默认凭证测试）
          </li>
          <li>
            <strong>Configuration → App settings</strong>：Allowed domains 添加{" "}
            <code>http://localhost:3000</code>；Advanced 里 OAuth redirect 添加同地址（精确匹配）
          </li>
          <li>
            若用自有 X 应用：X Developer → Callback URL 填{" "}
            <code>https://auth.privy.io/api/v1/oauth/callback</code>，类型选 Web app（Confidential），把 Client ID/Secret 填回 Privy
          </li>
          <li>
            <code>.env.local</code> 的 App ID 必须与 Dashboard 当前应用一致（cmp 开头）
          </li>
        </ol>
        <p>
          文档：{" "}
          <a
            href="https://docs.privy.io/basics/get-started/dashboard/configure-login-methods"
            className="text-indigo-400 underline"
            target="_blank"
            rel="noreferrer"
          >
            Configure login methods
          </a>
        </p>
      </div>
    </details>
  );
}
