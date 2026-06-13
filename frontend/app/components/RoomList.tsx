"use client";
import { useState, useMemo } from "react";
import Link from "next/link";

const ROOM_IMAGES = [
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  "https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=600&q=80",
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80",
  "https://images.unsplash.com/photo-1462826303086-329426d1aef5?w=600&q=80",
  "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=600&q=80",
  "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?w=600&q=80",
];

interface Room {
  id: string | number;
  name: string;
  capacity: number;
  disponible: boolean;
  sessions?: { id: string; title: string; startTime: string; endTime: string }[];
}

export default function RoomList({ initialRooms }: { initialRooms: Room[] }) {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "available" | "occupied">("all");
  const [selected, setSelected] = useState<Room | null>(null);

  const filtered = useMemo(() =>
    initialRooms
      .filter(r => r.name.toLowerCase().includes(search.toLowerCase()))
      .filter(r => filterStatus === "all" || (filterStatus === "available" ? r.disponible !== false : r.disponible === false)),
    [search, filterStatus, initialRooms]
  );

  const available = initialRooms.filter(r => r.disponible !== false).length;

  return (
    <div style={{ paddingTop: 20 }}>
      {/* Filters */}
      <div style={{
        background: "white", borderRadius: 20, padding: "20px 24px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
        display: "flex", gap: 14, flexWrap: "wrap" as const,
        marginBottom: 32, alignItems: "center"
      }}>
        <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }}>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher une salle..."
            style={{ width: "100%", padding: "11px 16px 11px 42px", border: "1.5px solid #e2e8f0", borderRadius: 12, fontSize: "0.9rem", outline: "none", boxSizing: "border-box" as const, background: "#f8fafc" }} />
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {([["all","Toutes"],["available","Disponibles"],["occupied","Occupées"]] as const).map(([val, label]) => (
            <button key={val} onClick={() => setFilterStatus(val)}
              style={{
                padding: "10px 18px", borderRadius: 50, border: "1.5px solid",
                borderColor: filterStatus === val ? "#10b981" : "#e2e8f0",
                background: filterStatus === val ? "#10b981" : "white",
                color: filterStatus === val ? "white" : "#64748b",
                fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", transition: "all 0.2s"
              }}>{label}</button>
          ))}
        </div>
        <span style={{ color: "#94a3b8", fontSize: "0.85rem" }}>{available}/{initialRooms.length} disponibles</span>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 24 }}>
        {filtered.map((room, idx) => {
          const dispo = room.disponible !== false;
          const img = ROOM_IMAGES[idx % ROOM_IMAGES.length];
          const nextSession = room.sessions?.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())[0];
          return (
            <div key={room.id}
              style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1.5px solid", borderColor: dispo ? "#e2e8f0" : "#fecaca", boxShadow: "0 4px 20px rgba(0,0,0,0.05)", transition: "all 0.3s" }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "translateY(-5px)"; el.style.boxShadow = "0 20px 50px rgba(0,0,0,0.1)"; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = ""; el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)"; }}>
              {/* Image */}
              <div style={{ height: 160, overflow: "hidden", position: "relative" }}>
                <img src={img} alt={room.name} style={{ width: "100%", height: "100%", objectFit: "cover", filter: dispo ? "none" : "grayscale(40%)" }} loading="lazy" />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent)" }} />
                {/* Status badge */}
                <div style={{
                  position: "absolute", top: 14, right: 14,
                  background: dispo ? "#10b981" : "#ef4444",
                  color: "white", fontSize: "0.72rem", fontWeight: 700,
                  padding: "5px 14px", borderRadius: 50,
                  display: "flex", alignItems: "center", gap: 6,
                  boxShadow: dispo ? "0 4px 12px rgba(16,185,129,0.4)" : "0 4px 12px rgba(239,68,68,0.4)"
                }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "rgba(255,255,255,0.7)", display: "inline-block" }} />
                  {dispo ? "Disponible" : "Occupée"}
                </div>
                {/* Name overlay */}
                <h3 style={{ position: "absolute", bottom: 14, left: 16, color: "white", fontSize: "1.05rem", fontWeight: 800, margin: 0, textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>{room.name}</h3>
              </div>
              {/* Content */}
              <div style={{ padding: "18px 20px 20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#374151", fontSize: "0.88rem" }}>
                    <span style={{ fontSize: "1.1rem" }}>👥</span>
                    <strong>{room.capacity}</strong>
                    <span style={{ color: "#94a3b8" }}>places</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#374151", fontSize: "0.88rem" }}>
                    <span style={{ fontSize: "1.1rem" }}>🎤</span>
                    <strong>{room.sessions?.length || 0}</strong>
                    <span style={{ color: "#94a3b8" }}>sessions</span>
                  </div>
                </div>
                {nextSession && (
                  <div style={{ background: "#f8fafc", borderRadius: 10, padding: "10px 14px", marginBottom: 14, borderLeft: "3px solid #d4af37" }}>
                    <div style={{ fontSize: "0.72rem", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: 0.5, marginBottom: 4 }}>Prochaine session</div>
                    <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "#1e293b" }}>{nextSession.title}</div>
                    <div style={{ fontSize: "0.75rem", color: "#64748b" }}>
                      {new Date(nextSession.startTime).toLocaleString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                    </div>
                  </div>
                )}
                <button onClick={() => setSelected(room)}
                  style={{ width: "100%", padding: "11px", borderRadius: 12, border: "none", background: dispo ? "linear-gradient(135deg,#10b981,#059669)" : "#f1f5f9", color: dispo ? "white" : "#64748b", fontWeight: 700, fontSize: "0.88rem", cursor: "pointer", transition: "all 0.2s" }}>
                  {dispo ? "📋 Voir les détails" : "🔒 Salle occupée"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
          onClick={() => setSelected(null)}>
          <div onClick={e => e.stopPropagation()}
            style={{ background: "white", borderRadius: 24, padding: 32, maxWidth: 520, width: "100%", boxShadow: "0 30px 80px rgba(0,0,0,0.3)", maxHeight: "80vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div>
                <h2 style={{ margin: "0 0 6px", color: "#0f172a" }}>{selected.name}</h2>
                <span style={{ background: selected.disponible !== false ? "#dcfce7" : "#fee2e2", color: selected.disponible !== false ? "#16a34a" : "#dc2626", fontSize: "0.78rem", fontWeight: 700, padding: "3px 12px", borderRadius: 50 }}>
                  {selected.disponible !== false ? "✅ Disponible" : "🔴 Occupée"}
                </span>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: "#f1f5f9", border: "none", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", fontSize: "1.2rem" }}>×</button>
            </div>
            <img src={ROOM_IMAGES[initialRooms.indexOf(selected) % ROOM_IMAGES.length]} alt={selected.name}
              style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 14, marginBottom: 20 }} />
            <div style={{ display: "flex", gap: 20, marginBottom: 24 }}>
              <div style={{ flex: 1, textAlign: "center", background: "#f8fafc", borderRadius: 12, padding: "14px 0" }}>
                <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a" }}>{selected.capacity}</div>
                <div style={{ color: "#64748b", fontSize: "0.78rem" }}>Capacité</div>
              </div>
              <div style={{ flex: 1, textAlign: "center", background: "#f8fafc", borderRadius: 12, padding: "14px 0" }}>
                <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a" }}>{selected.sessions?.length || 0}</div>
                <div style={{ color: "#64748b", fontSize: "0.78rem" }}>Sessions</div>
              </div>
            </div>
            {selected.sessions && selected.sessions.length > 0 && (
              <>
                <h4 style={{ margin: "0 0 12px", color: "#0f172a" }}>Sessions planifiées</h4>
                <div style={{ display: "flex", flexDirection: "column" as const, gap: 8 }}>
                  {selected.sessions.map(s => (
                    <div key={s.id} style={{ background: "#f8fafc", borderRadius: 10, padding: "12px 14px", borderLeft: "3px solid #3b82f6" }}>
                      <div style={{ fontWeight: 600, color: "#1e293b", fontSize: "0.9rem" }}>{s.title}</div>
                      <div style={{ color: "#64748b", fontSize: "0.78rem", marginTop: 3 }}>
                        {new Date(s.startTime).toLocaleString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })} →{" "}
                        {new Date(s.endTime).toLocaleString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
