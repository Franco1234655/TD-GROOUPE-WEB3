"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import "./favorites.css";

interface FavoriteItem {
  id: string;
  type: "session" | "event" | "speaker";
  title: string;
  subtitle?: string;
  date?: string;
  tag?: string;
  addedAt: number;
}

const SAMPLE_FAVORITES: FavoriteItem[] = [
  { id: "s1", type: "session", title: "Introduction à la Blockchain", subtitle: "Salle Innovation · EventSync 2025", date: "2025-06-15T10:00:00", tag: "Tech", addedAt: Date.now() - 86400000 },
  { id: "s2", type: "session", title: "Web3 & DeFi : enjeux actuels", subtitle: "Salle Horizon · Web3 Summit", date: "2025-06-16T14:30:00", tag: "Finance", addedAt: Date.now() - 172800000 },
  { id: "e1", type: "event", title: "Web3 Summit Madagascar", subtitle: "Antananarivo · 3 jours", date: "2025-06-14T09:00:00", tag: "Conférence", addedAt: Date.now() - 259200000 },
  { id: "s3", type: "session", title: "Smart Contracts en pratique", subtitle: "Salle Alpha · DevFest", date: "2025-07-01T11:00:00", tag: "Dev", addedAt: Date.now() - 43200000 },
  { id: "e2", type: "event", title: "DevFest Tana 2025", subtitle: "Ivandry · 2 jours", date: "2025-07-01T08:00:00", tag: "Dev", addedAt: Date.now() - 3600000 },
];

const typeLabel: Record<string, string> = {
  session: "Session",
  event: "Événement",
  speaker: "Intervenant",
};

const tagColors: Record<string, string> = {
  Tech: "#3b82f6",
  Finance: "#10b981",
  Dev: "#8b5cf6",
  Conférence: "#f59e0b",
  Design: "#ec4899",
};

function formatDate(dateStr?: string) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function timeAgo(ts: number) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 60) return `il y a ${m}min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `il y a ${h}h`;
  return `il y a ${Math.floor(h / 24)}j`;
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [filter, setFilter] = useState<"all" | "session" | "event" | "speaker">("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "added">("added");
  const [removed, setRemoved] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) {
      try { setFavorites(JSON.parse(stored)); } catch { setFavorites(SAMPLE_FAVORITES); }
    } else {
      setFavorites(SAMPLE_FAVORITES);
      localStorage.setItem("favorites", JSON.stringify(SAMPLE_FAVORITES));
    }
  }, []);

  const removeFavorite = (id: string) => {
    setRemoved(id);
    setTimeout(() => {
      const updated = favorites.filter(f => f.id !== id);
      setFavorites(updated);
      localStorage.setItem("favorites", JSON.stringify(updated));
      setRemoved(null);
    }, 350);
  };

  const filtered = favorites
    .filter(f => filter === "all" || f.type === filter)
    .filter(f => f.title.toLowerCase().includes(search.toLowerCase()) || (f.subtitle || "").toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortBy === "added" ? b.addedAt - a.addedAt : (a.date || "").localeCompare(b.date || ""));

  const counts = {
    all: favorites.length,
    session: favorites.filter(f => f.type === "session").length,
    event: favorites.filter(f => f.type === "event").length,
    speaker: favorites.filter(f => f.type === "speaker").length,
  };

  return (
    <div className="fav-page">
      <div className="fav-hero">
        <div className="fav-hero-bg" />
        <div className="fav-hero-content">
          <Link href="/" className="fav-back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
            Retour
          </Link>
          <div className="fav-hero-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          </div>
          <h1 className="fav-title">Mes Favoris</h1>
          <p className="fav-subtitle">{favorites.length} élément{favorites.length !== 1 ? "s" : ""} sauvegardé{favorites.length !== 1 ? "s" : ""}</p>
        </div>
      </div>

      <div className="fav-body">
        <div className="fav-controls">
          <div className="fav-search-wrap">
            <svg className="fav-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input
              className="fav-search"
              type="text"
              placeholder="Rechercher..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select className="fav-sort" value={sortBy} onChange={e => setSortBy(e.target.value as any)}>
            <option value="added">Récemment ajoutés</option>
            <option value="date">Par date</option>
          </select>
        </div>

        <div className="fav-tabs">
          {(["all", "session", "event", "speaker"] as const).map(t => (
            <button
              key={t}
              className={`fav-tab ${filter === t ? "active" : ""}`}
              onClick={() => setFilter(t)}
            >
              {t === "all" ? "Tout" : typeLabel[t]}
              <span className="fav-tab-count">{counts[t]}</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="fav-empty">
            <div className="fav-empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </div>
            <p>Aucun favori trouvé</p>
            <Link href="/sessions" className="fav-cta">Explorer les sessions</Link>
          </div>
        ) : (
          <div className="fav-grid">
            {filtered.map(item => (
              <div key={item.id} className={`fav-card ${removed === item.id ? "removing" : ""}`}>
                <div className="fav-card-top">
                  <span className="fav-type-badge" data-type={item.type}>{typeLabel[item.type]}</span>
                  {item.tag && (
                    <span className="fav-tag" style={{ background: (tagColors[item.tag] || "#64748b") + "22", color: tagColors[item.tag] || "#64748b" }}>
                      {item.tag}
                    </span>
                  )}
                  <button className="fav-remove-btn" onClick={() => removeFavorite(item.id)} title="Retirer des favoris">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                  </button>
                </div>
                <h3 className="fav-card-title">{item.title}</h3>
                {item.subtitle && <p className="fav-card-sub">{item.subtitle}</p>}
                <div className="fav-card-footer">
                  {item.date && (
                    <span className="fav-card-date">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      {formatDate(item.date)}
                    </span>
                  )}
                  <span className="fav-card-ago">{timeAgo(item.addedAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
