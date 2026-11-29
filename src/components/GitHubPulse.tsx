"use client";
import { useEffect, useState } from "react";

type Pulse = { repos: number; lastPush: string; items: { repo: string; msg: string; at: string }[] };
const USER = "shankarmishra";
const KEY = "gh-pulse-v2";
// never surface repos or messages that must not appear on the profile
const HIDE = /qevnaro|rafly|claude|anthropic|freelanc|client/i;

const ago = (iso: string) => {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))}m ago`;
  if (s < 86400) return `${Math.round(s / 3600)}h ago`;
  return `${Math.round(s / 86400)}d ago`;
};

/** Live public GitHub activity. Cached per session; hides itself if the API is unreachable or rate-limited. */
export default function GitHubPulse({ dark = false }: { dark?: boolean }) {
  const [data, setData] = useState<Pulse | null>(null);

  useEffect(() => {
    try {
      const c = sessionStorage.getItem(KEY);
      if (c) { setData(JSON.parse(c)); return; }
    } catch {}
    const ctrl = new AbortController();
    (async () => {
      try {
        const [u, ev] = await Promise.all([
          fetch(`https://api.github.com/users/${USER}`, { signal: ctrl.signal }).then((r) => (r.ok ? r.json() : null)),
          fetch(`https://api.github.com/users/${USER}/events/public?per_page=30`, { signal: ctrl.signal }).then((r) => (r.ok ? r.json() : null)),
        ]);
        if (!u || !Array.isArray(ev)) return;
        const pushes = ev.filter((e: { type: string; repo: { name: string } }) => e.type === "PushEvent" && !HIDE.test(e.repo.name));
        // GitHub no longer ships commit messages in public events: show the latest distinct repos pushed to
        const seen = new Set<string>();
        const items = pushes
          .map((e: { repo: { name: string }; created_at: string; payload: { ref?: string; commits?: { message: string }[] } }) => ({
            repo: e.repo.name.split("/")[1],
            msg: e.payload.commits?.[0]?.message.split("\n")[0].slice(0, 70) ?? `pushed to ${(e.payload.ref ?? "main").replace("refs/heads/", "")}`,
            at: e.created_at,
          }))
          .filter((it: { repo: string; msg: string }) => {
            if (HIDE.test(it.msg) || seen.has(it.repo)) return false;
            seen.add(it.repo);
            return true;
          })
          .slice(0, 3);
        const p: Pulse = { repos: u.public_repos, lastPush: pushes[0]?.created_at ?? ev[0]?.created_at ?? "", items };
        setData(p);
        try { sessionStorage.setItem(KEY, JSON.stringify(p)); } catch {}
      } catch {}
    })();
    return () => ctrl.abort();
  }, []);

  if (!data || !data.lastPush) return null;
  const muted = dark ? "text-zinc-500" : "text-muted";
  return (
    <div className={`flex flex-col gap-3 rounded-2xl border p-5 ${dark ? "border-zinc-800 bg-zinc-900/60" : "border-ink/10 bg-white/50"}`}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500" style={{ animation: "live-ping 2.4s ease-out infinite" }} />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <span className={`font-poppins text-[10px] font-bold tracking-[0.16em] uppercase ${dark ? "text-zinc-300" : "text-ink"}`}>Live from GitHub</span>
        <span className={`font-poppins text-[10px] font-bold tracking-[0.14em] uppercase ${muted}`}>{data.repos} public repos · last push {ago(data.lastPush)}</span>
      </div>
      {data.items.length > 0 && (
        <ul className="space-y-1.5">
          {data.items.map((it, i) => (
            <li key={i} className={`flex gap-3 font-mono text-[11.5px] ${muted}`}>
              <span className="shrink-0 text-violet">{it.repo}</span>
              <span className="truncate">{it.msg}</span>
              <span className="ml-auto shrink-0 opacity-60">{ago(it.at)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
