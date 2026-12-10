export type Recipe = {
  title: string; ingredients: string[]; steps: string[]; servings: number | null;
  prep: number | null; cook: number | null; notes: string; tags: string[]; source: string;
};

/* ---------- text helpers ---------- */
export const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", frac12: "½", frac14: "¼", frac34: "¾", deg: "°", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…", eacute: "é", egrave: "è", ntilde: "ñ", reg: "®", trade: "™", copy: "©" };
export function decode(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+\d*);/gi, (m, e) => {
    if (e[0] === "#") { const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : m; }
    return ENT[e.toLowerCase()] ?? m;
  });
}
export const clean = (s: unknown): string =>
  typeof s === "string" ? decode(decode(s.replace(/<[^>]*>/g, " "))).replace(/\s+/g, " ").trim() : "";
export function minutes(iso: unknown): number | null {
  if (typeof iso !== "string") return null;
  const m = iso.match(/^P(?:(\d+)D)?T?(?:(\d+(?:\.\d+)?)H)?(?:(\d+(?:\.\d+)?)M)?(?:(\d+)S)?$/i);
  if (!m) { const n = parseInt(iso, 10); return Number.isFinite(n) && n > 0 ? n : null; }
  const t = (+(m[1] || 0)) * 1440 + (+(m[2] || 0)) * 60 + (+(m[3] || 0)) + Math.round(+(m[4] || 0) / 60);
  return t > 0 ? Math.round(t) : null;
}
export function yieldNum(y: unknown): number | null {
  const arr = Array.isArray(y) ? y : [y];
  for (const v of arr) {
    if (typeof v === "number" && v > 0) return Math.round(v);
    const m = String(v ?? "").match(/\d+/);
    if (m && +m[0] > 0) return Math.min(+m[0], 999);
  }
  return null;
}
export const asArr = (v: unknown): unknown[] => (Array.isArray(v) ? v : v == null ? [] : [v]);

/* ---------- schema.org Recipe from page HTML ---------- */
export function findRecipe(node: unknown, depth = 0): Record<string, unknown> | null {
  if (!node || typeof node !== "object" || depth > 6) return null;
  if (Array.isArray(node)) { for (const n of node) { const r = findRecipe(n, depth + 1); if (r) return r; } return null; }
  const o = node as Record<string, unknown>;
  const t = asArr(o["@type"]).map(String);
  if (t.some((x) => /(^|\/)Recipe$/i.test(x))) return o;
  for (const k of ["@graph", "mainEntity", "mainEntityOfPage", "itemListElement", "item"]) {
    const r = findRecipe(o[k], depth + 1); if (r) return r;
  }
  return null;
}
export function stepsFrom(v: unknown, out: string[] = []): string[] {
  for (const s of asArr(v)) {
    if (typeof s === "string") {
      // Some sites put all steps in one string separated by newlines.
      for (const line of s.split(/\n+|<br\s*\/?>|<\/p>/i)) { const c = clean(line); if (c) out.push(c); }
    } else if (s && typeof s === "object") {
      const o = s as Record<string, unknown>;
      if (o.itemListElement) stepsFrom(o.itemListElement, out);
      else { const c = clean(o.text ?? o.name ?? ""); if (c) out.push(c); }
    }
  }
  return out;
}
export function fromJsonLd(html: string, url: string): Recipe | null {
  const re = /<script[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    let data: unknown;
    try { data = JSON.parse(m[1].trim()); } catch {
      try { data = JSON.parse(m[1].trim().replace(/[\u0000-\u001f]+/g, " ")); } catch { continue; }
    }
    const r = findRecipe(data);
    if (!r) continue;
    const ingredients = asArr(r.recipeIngredient ?? r.ingredients).map(clean).filter(Boolean);
    const steps = stepsFrom(r.recipeInstructions);
    if (!ingredients.length && !steps.length) continue;
    let prep = minutes(r.prepTime), cook = minutes(r.cookTime);
    const total = minutes(r.totalTime);
    if (!cook && total) cook = prep && total > prep ? total - prep : prep ? null : total;
    const tags = [...asArr(r.recipeCategory), ...asArr(r.recipeCuisine)]
      .flatMap((x) => String(x).split(","))
      .map((x) => clean(x).toLowerCase()).filter((x) => x && x.length <= 24);
    return {
      title: clean(r.name), ingredients, steps, servings: yieldNum(r.recipeYield),
      prep, cook, notes: "", tags: [...new Set(tags)].slice(0, 4), source: url,
    };
  }
  return null;
}
export function pageText(html: string): string {
  return decode(html
    .replace(/<(script|style|noscript|svg|nav|footer|header|form|iframe)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/(p|div|li|h\d|tr|br|section|article)>/gi, "\n").replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " "))
    .replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}

/* ---------- no-key reader for pasted text with Ingredients / Steps headings ---------- */
export function basicRead(text: string): Recipe | null {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const isIng = (l: string) => /^(ingredients?|you('| wi)ll need|what you need)\b[:\s]*$/i.test(l.replace(/[#*_]/g, "").trim());
  const isStep = (l: string) => /^(instructions?|directions?|method|steps?|preparation|how to make( it)?)\b[:\s]*$/i.test(l.replace(/[#*_]/g, "").trim());
  const isNote = (l: string) => /^(notes?|tips?|recipe notes?|cook'?s notes?)\b[:\s]*$/i.test(l.replace(/[#*_]/g, "").trim());
  const i = lines.findIndex(isIng), s = lines.findIndex(isStep);
  if (i < 0 || s < 0) return null;
  const strip = (l: string) => l.replace(/^([-*•▢☐□◦‣]|\d+[.)]|step \d+[:.]?)\s*/i, "").trim();
  const n = lines.findIndex((l, k) => k > Math.max(i, s) && isNote(l));
  const seg = (a: number, b: number) => lines.slice(a + 1, b < 0 ? undefined : b).map(strip).filter(Boolean);
  const ingredients = i < s ? seg(i, s) : seg(i, n > i ? n : -1);
  const steps = s < i ? seg(s, i) : seg(s, n > s ? n : -1);
  const head = lines.slice(0, Math.min(i, s));
  const num = (re: RegExp) => { for (const l of head) { const m = l.match(re); if (m) return +m[1]; } return null; };
  return {
    title: strip(head[0] || "").replace(/[#*]/g, "").slice(0, 120), ingredients, steps,
    servings: num(/(?:serves|servings|yield)\D{0,3}(\d+)/i),
    prep: num(/prep(?:\s*time)?\D{0,3}(\d+)\s*min/i), cook: num(/cook(?:\s*time)?\D{0,3}(\d+)\s*min/i),
    notes: n >= 0 ? seg(n, -1).join("\n") : "", tags: [], source: "",
  };
}

/* ---------- safe page fetch ---------- */
export function okUrl(raw: string): URL | null {
  let u: URL; try { u = new URL(raw); } catch { return null; }
  if (!/^https?:$/.test(u.protocol)) return null;
  const h = u.hostname.toLowerCase();
  if (h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || !h.includes(".")) return null;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(h) || h.includes(":") || h.startsWith("[")) return null; // no raw IPs
  return u;
}
export async function getPage(u: URL): Promise<string> {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 12000);
  try {
    const r = await fetch(u, {
      signal: ctl.signal, redirect: "follow",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml", "Accept-Language": "en-US,en;q=0.9",
      },
    });
    if (!r.ok) throw new Error("status " + r.status);
    const reader = r.body!.getReader(); const dec = new TextDecoder(); let out = "";
    while (out.length < 4_000_000) { const { done, value } = await reader.read(); if (done) break; out += dec.decode(value, { stream: true }); }
    reader.cancel().catch(() => {});
    return out;
  } finally { clearTimeout(t); }
}

