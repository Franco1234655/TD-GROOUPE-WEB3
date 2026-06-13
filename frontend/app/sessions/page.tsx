"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

type Session = {
  id: string;
  title: string;
  date: string;
  description: string;
  tag?: string;
  speaker?: string;
  room?: string;
  live?: boolean;
};

const TAGS = ["Tout", "Blockchain", "DeFi", "NFT", "Dev", "Design", "Web3"];
const TAG_COLORS: Record<string, string> = {
  Blockchain: "#3b82f6", DeFi: "#10b981", NFT: "#8b5cf6", Dev: "#f59e0b", Design: "#ec4899", Web3: "#06b6d4"
};

const DEMO_SESSIONS: Session[] = [
  { id: "1", title: "Introduction à la Blockchain", date: "2025-06-15", description: "Les fondamentaux de la blockchain expliqués simplement.", tag: "Blockchain", speaker: "Rakoto A.", room: "Salle Innovation", live: false },
  { id: "2", title: "Web3 & DeFi : enjeux actuels", date: "2025-06-16", description: "Tour d'horizon des protocoles DeFi les plus prometteurs.", tag: "DeFi", speaker: "Miora R.", room: "Salle Horizon" },
  { id: "3", title: "Créer son premier NFT", date: "2025-06-17", description: "Workshop pratique pour mint vos premiers NFTs.", tag: "NFT", speaker: "Jean-Luc R.", room: "Salle Alpha" },
  { id: "4", title: "Smart Contracts en pratique", date: "2025-07-01", description: "Développez et déployez des smart contracts Solidity.", tag: "Dev", speaker: "Fidy M.", room: "Salle Tech" },
  { id: "5", title: "UX/UI pour les dApps", date: "2025-07-02", description: "Bonnes pratiques de design pour les applications décentralisées.", tag: "Design", speaker: "Soa L.", room: "Salle Créa" },
  { id: "6", title: "L'avenir du Web3 à Madagascar", date: "2025-07-03", description: "Vision et perspectives pour l'écosystème Web3 local.", tag: "Web3", speaker: "Panel", room: "Grande Salle", live: true },
];

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export default function SessionsPage() {
  const [sessions, setSessions] = useState<Session[]>(DEMO_SESSIONS);
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("Tout");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = sessions
    .filter(s => tag === "Tout" || s.tag === tag)
    .filter(s => s.title.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Segoe UI',system-ui,sans-serif" }}>

      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg,#0f172a,#1e293b)",
        padding: "80px 24px 100px",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1400&q=60)",
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: 0.12
        }} />
        <div style={{ position: "relative", maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <span style={{ background: "rgba(212,175,55,0.2)", border: "1px solid rgba(212,175,55,0.4)", borderRadius: 50, padding: "6px 18px", color: "#fcd34d", fontSize: "0.78rem", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" as const }}>
            🎤 Programme des sessions
          </span>
          <h1 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 900, color: "white", margin: "20px 0 16px", letterSpacing: -1 }}>
            Toutes les sessions
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", lineHeight: 1.7, margin: "0 0 32px" }}>
            Ateliers, conférences et panels — explorez le programme complet.
          </p>
          {/* Search bar */}
          <div style={{ position: "relative", maxWidth: 480, margin: "0 auto" }}>
            <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", fontSize: "1rem" }}>🔍</span>
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher une session..."
              style={{ width: "100%", padding: "14px 18px 14px 48px", borderRadius: 50, border: "none", fontSize: "1rem", background: "rgba(255,255,255,0.95)", outline: "none", boxSizing: "border-box" as const }}
            />
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "-40px auto 0", padding: "0 20px 80px", position: "relative" }}>
        {/* White card wrapper */}
        <div style={{ background: "white", borderRadius: 24, boxShadow: "0 20px 60px rgba(0,0,0,0.08)", padding: "28px 32px" }}>
          {/* Tags + view toggle */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" as const, gap: 12, marginBottom: 28 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" as const }}>
              {TAGS.map(t => (
                <button key={t} onClick={() => setTag(t)}
                  style={{
                    padding: "7px 18px", borderRadius: 50,
                    border: tag === t ? "none" : "1.5px solid #e2e8f0",
                    background: tag === t ? (TAG_COLORS[t] || "#0f172a") : "white",
                    color: tag === t ? "white" : "#64748b",
                    fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", transition: "all 0.2s"
                  }}>
                  {t}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {(["grid","list"] as const).map(v => (
                <button key={v} onClick={() => setView(v)}
                  style={{ padding: "7px 14px", borderRadius: 8, border: "1.5px solid #e2e8f0", background: view === v ? "#0f172a" : "white", color: view === v ? "white" : "#64748b", cursor: "pointer", fontWeight: 700 }}>
                  {v === "grid" ? "⊞" : "☰"}
                </button>
              ))}
            </div>
          </div>

          <div style={{ color: "#94a3b8", fontSize: "0.85rem", marginBottom: 20 }}>{filtered.length} session{filtered.length !== 1 ? "s" : ""}</div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "64px 20px" }}>
              <div style={{ fontSize: "3rem", marginBottom: 16 }}>🔍</div>
              <p style={{ color: "#94a3b8" }}>Aucune session trouvée</p>
            </div>
          ) : view === "grid" ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
              {filtered.map(s => (
                <div key={s.id} style={{
                  border: "1.5px solid #e2e8f0", borderRadius: 18, overflow: "hidden",
                  transition: "all 0.25s", background: "white"
                }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "translateY(-4px)"; el.style.boxShadow = "0 16px 40px rgba(59,130,246,0.12)"; el.style.borderColor = "#bfdbfe"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = ""; el.style.boxShadow = ""; el.style.borderColor = "#e2e8f0"; }}>
                  {/* Card top image placeholder */}
                  <div style={{ height: 6, background: TAG_COLORS[s.tag || ""] || "#3b82f6" }} />
                  <div style={{ padding: "20px 22px 22px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                      <div style={{ display: "flex", gap: 8 }}>
                        {s.live && <span style={{ background: "#dc2626", color: "white", fontSize: "0.7rem", fontWeight: 700, padding: "2px 10px", borderRadius: 50 }}>● LIVE</span>}
                        {s.tag && <span style={{ background: (TAG_COLORS[s.tag] || "#3b82f6") + "22", color: TAG_COLORS[s.tag] || "#3b82f6", fontSize: "0.72rem", fontWeight: 700, padding: "3px 10px", borderRadius: 50 }}>{s.tag}</span>}
                      </div>
                    </div>
                    <h3 style={{ margin: "0 0 8px", fontSize: "1rem", fontWeight: 700, color: "#0f172a", lineHeight: 1.4 }}>{s.title}</h3>
                    <p style={{ color: "#64748b", fontSize: "0.85rem", lineHeight: 1.6, margin: "0 0 16px" }}>{s.description}</p>
                    <div style={{ display: "flex", flexDirection: "column" as const, gap: 5, marginBottom: 18 }}>
                      {s.date && <span style={{ color: "#94a3b8", fontSize: "0.78rem" }}>📅 {formatDate(s.date)}</span>}
                      {s.speaker && <span style={{ color: "#94a3b8", fontSize: "0.78rem" }}>🎤 {s.speaker}</span>}
                      {s.room && <span style={{ color: "#94a3b8", fontSize: "0.78rem" }}>📍 {s.room}</span>}
                    </div>
                    <Link href={`/sessions/${s.id}`} style={{ display: "block", textAlign: "center", background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", color: "white", padding: "10px", borderRadius: 10, fontWeight: 600, fontSize: "0.85rem", textDecoration: "none" }}>
                      Voir la session →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 14 }}>
              {filtered.map(s => (
                <div key={s.id} style={{ display: "flex", gap: 20, alignItems: "center", padding: "18px 22px", border: "1.5px solid #e2e8f0", borderRadius: 14, background: "white", transition: "all 0.2s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = "#bfdbfe"; el.style.background = "#f8faff"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = "#e2e8f0"; el.style.background = "white"; }}>
                  <div style={{ width: 4, height: 50, background: TAG_COLORS[s.tag || ""] || "#3b82f6", borderRadius: 4, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: 8, marginBottom: 4 }}>
                      {s.live && <span style={{ background: "#dc2626", color: "white", fontSize: "0.68rem", fontWeight: 700, padding: "2px 8px", borderRadius: 50 }}>● LIVE</span>}
                      {s.tag && <span style={{ color: TAG_COLORS[s.tag] || "#3b82f6", fontSize: "0.75rem", fontWeight: 700 }}>{s.tag}</span>}
                    </div>
                    <div style={{ fontWeight: 700, color: "#0f172a", marginBottom: 2 }}>{s.title}</div>
                    <div style={{ color: "#64748b", fontSize: "0.82rem" }}>{s.speaker && `🎤 ${s.speaker}`} {s.room && `· 📍 ${s.room}`}</div>
                  </div>
                  <div style={{ color: "#94a3b8", fontSize: "0.8rem", whiteSpace: "nowrap" as const }}>{s.date && formatDate(s.date)}</div>
                  <Link href={`/sessions/${s.id}`} style={{ background: "#eff6ff", color: "#2563eb", padding: "8px 16px", borderRadius: 8, fontWeight: 600, fontSize: "0.82rem", textDecoration: "none", whiteSpace: "nowrap" as const }}>Voir →</Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
