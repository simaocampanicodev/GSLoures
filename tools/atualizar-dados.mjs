#!/usr/bin/env node
/* =========================================================
   GS LOURES · atualização automática dos dados desportivos
   Uso:  node tools/atualizar-dados.mjs            (escreve assets/js/live.js)
         node tools/atualizar-dados.mjs --dry      (só mostra o que mudou)
   Fontes (páginas públicas, lidas uma vez por execução):
     zerozero.pt  -> jogos e horários, plantel (com números), equipa técnica, dirigentes
     ogol.com.br  -> classificação e presidente
   O site lê assets/js/live.js por cima do data.js. Se uma fonte falhar ou vier incompleta,
   o ficheiro NÃO é alterado e o site continua com os últimos dados bons.
   Não precisa de dependências (Node 18 ou mais recente).
   ========================================================= */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const DRY = process.argv.includes("--dry");
const UA = "Mozilla/5.0 (compatible; GSLouresSite/1.0; atualizacao-diaria)";

const SRC = {
  zzJogos: "https://www.zerozero.pt/equipa/gs-loures/3597/jogos",
  zzPlantel: "https://www.zerozero.pt/equipa/gs-loures/3597/plantel",
  ogEdicao: "https://www.ogol.com.br/edicao/af-lisboa-1-divisao-sabseg-2026-27/223596",
  ogEquipa: "https://www.ogol.com.br/equipe/gs-loures/3597",
};

const get = async (url) => {
  const r = await fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "pt-PT,pt;q=0.9" } });
  if (!r.ok) throw new Error(`${url} respondeu ${r.status}`);
  return r.text();
};
const txt = (s) => s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#039;|&#39;/g, "'").replace(/\s+/g, " ").trim();

// nomes curtos usados no site
const NOMES = { "Associação Murteirense": "Ass. Murteirense", "Desportivo O. Moscavide": "Desp. O. Moscavide", "1º Dezembro B": "1.º Dezembro B", "1.º Dezembro B": "1.º Dezembro B" };
const nome = (t) => NOMES[t.trim()] || t.trim();
const POS = { "Guarda Redes": "Guarda-redes", Defesa: "Defesas", Médio: "Médios", Avançado: "Avançados" };

/* ---------- jogos (zerozero) ---------- */
const parseJogos = (html) => {
  const rows = html.match(/<tr data-lj[\s\S]*?<\/tr>/g) || [];
  const out = [];
  for (const r of rows) {
    const m = r.match(/<td class="double" >(\d{4}-\d{2}-\d{2})<\/td><td>(\d{2}:\d{2})<\/td><td>\((C|F)\)<\/td>/);
    const opp = r.match(/<td class="text"[^>]*>([\s\S]*?)<\/td><td class="result"><a[^>]*>([^<]*)<\/a>/);
    const comp = r.match(/<div class="text"><a[^>]*>([^<]+)<\/a><\/div><\/div><\/td><td class="[^"]*">([^<]+)<\/td>/);
    if (!m || !opp || !comp) continue;
    const casa = m[3] === "C";
    const score = /^\d+-\d+$/.test(opp[2].trim()) ? opp[2].trim() : null;
    const taca = /Taça/i.test(comp[1]);
    const adv = nome(txt(opp[1]));
    out.push({
      date: m[1],
      comp: taca ? "Taça AF Lisboa" : "AF Lisboa 1.ª Divisão",
      round: taca ? (comp[2] === "1E" ? "1.ª eliminatória" : comp[2]) : comp[2],
      h: casa ? "GS Loures" : adv,
      a: casa ? adv : "GS Loures",
      s: score,
      time: score ? undefined : m[2],
    });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
};

/* ---------- plantel e equipa técnica (zerozero) ---------- */
const parsePlantel = (html) => {
  const i0 = html.indexOf('id="team_squad"');
  const i1 = html.indexOf('class="team_staff');
  if (i0 < 0 || i1 < 0) throw new Error("zerozero: estrutura do plantel mudou");
  const squadHtml = html.slice(i0, i1);
  const staffHtml = html.slice(i1, i1 + 20000);

  const marks = [...squadHtml.matchAll(/<div class="section">([^<]*)<\/div>|<div class="staff">/g)];
  const groups = new Map();
  let cur = null;
  marks.forEach((t, k) => {
    if (t[1] !== undefined) { cur = POS[t[1].trim()] || t[1].trim(); if (!groups.has(cur)) groups.set(cur, []); return; }
    const c = squadHtml.slice(t.index, marks[k + 1] ? marks[k + 1].index : squadHtml.length);
    const name = c.match(/<a href="\/jogador\/[^"]*">([^<]+)<\/a>/);
    const age = c.match(/(\d+) anos/);
    if (!name || !age || !cur) return;
    const nat = c.match(/title="([^"]+)" href="\/pais/);
    const num = c.match(/class="number">([^<]*)</);
    groups.get(cur).push({ n: txt(name[1]), age: +age[1], nat: nat && nat[1] !== "Portugal" ? nat[1] : "", num: num && /^\d+$/.test(num[1].trim()) ? num[1].trim() : "" });
  });
  const squad = ["Guarda-redes", "Defesas", "Médios", "Avançados"].map((g) => [g, groups.get(g) || []]).filter(([, l]) => l.length);

  const staff = [];
  for (const blk of staffHtml.split('<div class="innerbox">').slice(1)) {
    const sec = (blk.match(/<div class="section">([^<]*)<\/div>/) || [])[1] || "";
    for (const c of blk.split('<div class="staff">').slice(1)) {
      const nm = c.match(/<div class="text"><a href="[^"]*">([^<]+)<\/a><\/div>/);
      if (!nm) continue;
      const span = (c.match(/<\/div><span>([^<]*)<\/span>/) || [])[1] || "";
      let role = /anos/.test(span) ? (sec === "Treinador" ? "Treinador principal" : sec) : span.trim() || sec;
      if (sec === "Outros Técnicos" && /anos/.test(span)) role = "Equipa técnica";
      staff.push([txt(nm[1]), role]);
    }
  }
  return { squad, staff };
};

/* ---------- classificação e presidente (ogol) ---------- */
const parseTabela = (html) => {
  const tabs = [...html.matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => m[0]);
  const tb = tabs.find((t) => /<th[^>]*>\s*P\s*<\/th>/.test(t) || /Fut\. Benfica|GS Loures/.test(t) && /\+\d+|-\d+/.test(txt(t)) && /SG/.test(txt(t)));
  if (!tb) throw new Error("ogol: tabela não encontrada");
  const out = [];
  for (const tr of tb.match(/<tr[\s\S]*?<\/tr>/g) || []) {
    const cells = (tr.match(/<td[\s\S]*?<\/td>/g) || []).map(txt).filter(Boolean);
    const team = (tr.match(/<td class="text"[^>]*>\s*(?:<a[^>]*>)?\s*(?:<b>)?([^<]+)/) || [])[1];
    if (!team) continue;
    const nums = cells.filter((c) => /^[+-]?\d+$/.test(c)).map(Number);
    // pos, pts, j, v, e, d, gm, gc, sg
    if (nums.length < 9) continue;
    const [, pts, j, v, e, d, gm, gc] = nums;
    out.push([nome(txt(team)), pts, j, v, e, d, gm, gc]);
  }
  return out;
};
const parsePresidente = (html) => (html.match(/<span class="card-data__label">Presidente<\/span><span class="card-data__value">([^<]+)<\/span>/) || [])[1]?.trim() || "";

/* ---------- execução ---------- */
const lerDataAtual = async () => {
  const code = await readFile(join(root, "assets/js/data.js"), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  return sandbox.window.GSL;
};

const main = async () => {
  const [zzJ, zzP, ogE, ogQ] = await Promise.all([get(SRC.zzJogos), get(SRC.zzPlantel), get(SRC.ogEdicao), get(SRC.ogEquipa)]);
  const fixtures = parseJogos(zzJ);
  const { squad, staff } = parsePlantel(zzP);
  const table = parseTabela(ogE);
  const president = parsePresidente(ogQ);

  // verificações: se algo vier incompleto, não se mexe nos dados do site
  const erros = [];
  if (fixtures.length < 25) erros.push(`só ${fixtures.length} jogos lidos`);
  const nJog = squad.reduce((n, [, l]) => n + l.length, 0);
  if (nJog < 18) erros.push(`só ${nJog} jogadores lidos`);
  if (!staff.some(([, r]) => /Treinador principal/i.test(r))) erros.push("treinador principal não encontrado");
  if (table.length < 12) erros.push(`só ${table.length} equipas na tabela`);
  if (!table.some(([t]) => t === "GS Loures")) erros.push("GS Loures não está na tabela");
  if (erros.length) { console.error("Dados incompletos, nada foi alterado:\n- " + erros.join("\n- ")); process.exit(1); }

  const antes = await lerDataAtual();
  const hoje = new Date();
  const updated = `${String(hoje.getDate()).padStart(2, "0")}/${String(hoje.getMonth() + 1).padStart(2, "0")}/${hoje.getFullYear()}`;
  const live = { updated, president, fixtures, squad: squad.map(([g, l]) => [g, l.map((p) => [p.n, p.age, p.nat || undefined, p.num || undefined])]), staff, table };

  /* o que mudou (para o registo) */
  const nomes = (sq) => new Set(sq.flatMap(([, l]) => l.map((p) => (Array.isArray(p) ? p[0] : p.n))));
  const A = nomes(antes.SQUAD), B = nomes(squad);
  const entram = [...B].filter((x) => !A.has(x)), saem = [...A].filter((x) => !B.has(x));
  const treinadorAntes = (antes.STAFF.find(([, r]) => /Treinador principal/i.test(r)) || [])[0];
  const treinadorAgora = (staff.find(([, r]) => /Treinador principal/i.test(r)) || [])[0];
  const resAntes = new Map(antes.FIXTURES.filter((f) => f.s).map((f) => [f.date + f.h + f.a, f.s]));
  const novosRes = fixtures.filter((f) => f.s && resAntes.get(f.date + f.h + f.a) !== f.s);
  const horaAntes = new Map(antes.FIXTURES.map((f) => [f.date + f.h + f.a, f.time]));
  const horas = fixtures.filter((f) => !f.s && horaAntes.get(f.date + f.h + f.a) !== f.time);
  const posAntes = antes.TABLE.findIndex((r) => r[0] === "GS Loures") + 1, posAgora = table.findIndex((r) => r[0] === "GS Loures") + 1;
  console.log(`Fontes lidas: ${fixtures.length} jogos, ${nJog} jogadores, ${staff.length} elementos de staff, ${table.length} equipas na tabela.`);
  console.log(`Treinador: ${treinadorAntes} -> ${treinadorAgora}${treinadorAntes === treinadorAgora ? " (igual)" : " (MUDOU)"}`);
  console.log(`Presidente: ${antes.CLUB.president} -> ${president || "(não lido)"}`);
  console.log(`Plantel: entram ${entram.join(", ") || "ninguém"}; saem ${saem.join(", ") || "ninguém"}`);
  console.log(`Resultados novos ou alterados: ${novosRes.map((f) => `${f.h} ${f.s} ${f.a}`).join("; ") || "nenhum"}`);
  console.log(`Horários que mudaram: ${horas.length}`);
  console.log(`Posição do GS Loures: ${posAntes}.º -> ${posAgora}.º`);

  if (DRY) { console.log("\n(--dry: nada foi escrito)"); return; }
  const ficheiro = `/* Gerado por tools/atualizar-dados.mjs em ${new Date().toISOString()}. Não editar à mão. */\nwindow.GSL_LIVE = ${JSON.stringify(live)};\n`;
  await mkdir(join(root, "assets/js"), { recursive: true });
  await writeFile(join(root, "assets/js/live.js"), ficheiro, "utf8");
  console.log("\nEscrito assets/js/live.js");
};

main().catch((e) => { console.error("Falhou:", e.message); process.exit(1); });
