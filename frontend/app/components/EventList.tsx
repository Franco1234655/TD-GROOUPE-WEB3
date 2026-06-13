"use client";
import { useState, useMemo } from "react";
import Link from "next/link";

const EVENT_IMAGES = [
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80",
  "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&q=80",
  "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&q=80",
  "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
];

interface Event {
  id: string | number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
}

function getStatus(start: string, end: string) {
  const now = Date.now();
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (now < s) return { label: "À venir", color: "#3b82f6", bg: "#eff6ff" };
  if (now > e) return { label: "Terminé", color: "#64748b", bg: "#f1f5f9" };
  return { label: "En cours", color: "#10b981", bg: "#f0fdf4" };
}

export default function EventList({ initialEvents }: { initialEvents: Event[] }) {
  const [search, setSearch] = useState("");
  const [filterLocation, setFilterLocation] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const locations = useMemo(() => {
    const locs = new Set(initialEvents.map(e => e.location));
    return ["all", ...Array.from(locs)];
  }, [initialEvents]);

  const filtered = useMemo(() => {
    return initialEvents.filter(ev => {
      const s = getStatus(ev.startDate, ev.endDate);
      const matchSearch = ev.title.toLowerCase().includes(search.toLowerCase()) || ev.description.toLowerCase().includes(search.toLowerCase());
      const matchLoc = filterLocation === "all" || ev.location === filterLocation;
      const matchStatus = filterStatus === "all" || s.label.toLowerCase().includes(filterStatus);
      return matchSearch && matchLoc && matchStatus;
    }).sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }, [search, filterLocation, filterStatus, initialEvents]);

  return (
    <div style={{ paddingTop: 20 }}>
      {/* Filters */}
      <div style={{
        background: "white", borderRadius: 20, padding: "20px 24px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
        display: "flex", gap: 14, flexWrap: "wrap" as const, marginBottom: 32, alignItems: "center"
      }}>
        <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }}>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher un événement..."
            style={{ width: "100%", padding: "11px 16px 11px 42px", border: "1.5px solid #e2e8f0", borderRadius: 12, fontSize: "0.9rem", outline: "none", boxSizing: "border-box" as const, background: "#f8fafc" }} />
        </div>
        <select value={filterLocation} onChange={e => setFilterLocation(e.target.value)}
          style={{ padding: "11px 16px", border: "1.5px solid #e2e8f0", borderRadius: 12, fontSize: "0.9rem", background: "#f8fafc", cursor: "pointer", outline: "none" }}>
          <option value="all">📍 Tous les lieux</option>
          {locations.filter(l => l !== "all").map(l => <option key={l} value={l}>{l}</option>)}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          style={{ padding: "11px 16px", border: "1.5px solid #e2e8f0", borderRadius: 12, fontSize: "0.9rem", background: "#f8fafc", cursor: "pointer", outline: "none" }}>
          <option value="all">📊 Tous les statuts</option>
          <option value="venir">À venir</option>
          <option value="cours">En cours</option>
          <option value="termin">Terminé</option>
        </select>
        <span style={{ color: "#94a3b8", fontSize: "0.85rem", whiteSpace: "nowrap" as const }}>{filtered.length} résultat{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 20px", background: "white", borderRadius: 20 }}>
          <div style={{ fontSize: "3.5rem", marginBottom: 16 }}>🔎</div>
          <p style={{ color: "#94a3b8", fontSize: "1.1rem" }}>Aucun événement trouvé</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 24 }}>
          {filtered.map((ev, idx) => {
            const status = getStatus(ev.startDate, ev.endDate);
            const img = EVENT_IMAGES[idx % EVENT_IMAGES.length];
            return (
              <div key={ev.id}
                style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid #e2e8f0", boxShadow: "0 4px 20px rgba(0,0,0,0.05)", transition: "all 0.3s" }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "translateY(-6px)"; el.style.boxShadow = "0 20px 50px rgba(59,130,246,0.13)"; el.style.borderColor = "#bfdbfe"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = ""; el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)"; el.style.borderColor = "#e2e8f0"; }}>
                {/* Image */}
                <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
                  <img src={img} alt={ev.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.4), transparent)" }} />
                  <span style={{ position: "absolute", top: 14, right: 14, background: status.bg, color: status.color, fontSize: "0.72rem", fontWeight: 700, padding: "4px 12px", borderRadius: 50 }}>
                    {status.label}
                  </span>
                </div>
                {/* Content */}
                <div style={{ padding: "20px 22px 22px" }}>
                  <h2 style={{ margin: "0 0 10px", fontSize: "1.05rem", fontWeight: 800, color: "#0f172a", lineHeight: 1.3 }}>{ev.title}</h2>
                  <p style={{ color: "#64748b", fontSize: "0.85rem", lineHeight: 1.6, margin: "0 0 16px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const, overflow: "hidden" }}>
                    {ev.description}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column" as const, gap: 5, marginBottom: 18 }}>
                    <span style={{ color: "#64748b", fontSize: "0.8rem" }}>📅 {new Date(ev.startDate).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</span>
                    <span style={{ color: "#64748b", fontSize: "0.8rem" }}>📍 {ev.location}</span>
                  </div>
                  <Link href={`/events/${ev.id}`}
                    style={{ display: "block", textAlign: "center", background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", color: "white", padding: "11px", borderRadius: 12, fontWeight: 700, fontSize: "0.88rem", textDecoration: "none" }}>
                    Voir l'événement →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
