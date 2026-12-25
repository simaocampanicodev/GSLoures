#!/usr/bin/env node
/* =========================================================
   GS LOURES · atualiza os dados desportivos e publica-os
   Uso:  node tools/publicar-dados.mjs
   Traz a última versão do repositório, corre atualizar-dados.mjs e, se houver alterações,
   envia só o assets/js/live.js. A Vercel publica o site a seguir.
   ========================================================= */
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const FICHEIRO = "assets/js/live.js";
const corre = (cmd, ...args) => execFileSync(cmd, args, { cwd: root, stdio: "inherit" });
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();

try {
  if (git("branch", "--show-current") !== "main") throw new Error("a pasta não está no ramo main");
  corre("git", "pull", "--ff-only", "--quiet");
  corre(process.execPath, "tools/atualizar-dados.mjs");
  if (git("status", "--porcelain", "--", FICHEIRO)) {
    corre("git", "commit", "--quiet", "-m", `Atualizar dados desportivos (${new Date().toISOString().slice(0, 10)})`, "--", FICHEIRO);
  }
  // também envia o que tenha ficado por enviar numa vez anterior
  if (git("rev-list", "--count", "@{u}..HEAD") === "0") console.log("Nada para publicar.");
  else { corre("git", "push", "--quiet"); console.log("Dados publicados."); }
} catch (e) {
  console.error("Não foi publicado:", e.message);
  process.exit(1);
}
