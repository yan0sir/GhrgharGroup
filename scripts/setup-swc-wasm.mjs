// Windows Smart App Control can block Next.js's native compiler
// (next-swc.win32-x64-msvc.node). Next then falls back to the WebAssembly build,
// but it looks for it in node_modules/next/wasm/ and tries to download it there,
// which fails on Windows. This copies the installed @next/swc-wasm-nodejs into
// that folder so the fallback works. Harmless where the native compiler loads.
import { cpSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);

try {
  const source = dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
  const nextDir = dirname(require.resolve("next/package.json"));
  const target = join(nextDir, "wasm", "@next", "swc-wasm-nodejs");
  if (!existsSync(join(target, "wasm.js"))) {
    cpSync(source, target, { recursive: true });
    console.log(
      "setup-swc-wasm: copied WebAssembly compiler for Next.js fallback",
    );
  }
} catch {
  // Package not installed (e.g. production install): nothing to do.
}
