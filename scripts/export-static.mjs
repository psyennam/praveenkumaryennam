import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const PORT = 43219;
const BASE_PATH = "/praveenkumaryennam/";
const OUT_DIR = path.resolve(".output/public");

async function waitForServer(url, retries = 30) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Server did not respond at ${url}`);
}

const server = spawn(process.execPath, [".output/server/index.mjs"], {
  env: { ...process.env, PORT: String(PORT), HOST: "127.0.0.1" },
  stdio: "inherit",
});

try {
  const res = await waitForServer(`http://127.0.0.1:${PORT}${BASE_PATH}`);
  const html = await res.text();
  await writeFile(path.join(OUT_DIR, "index.html"), html, "utf8");
  await writeFile(path.join(OUT_DIR, "404.html"), html, "utf8");
  console.log(`Exported static index.html & 404.html to ${OUT_DIR}`);
} finally {
  server.kill();
}
