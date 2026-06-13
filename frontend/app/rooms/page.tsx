import { getRooms } from "@/app/services/roomService";
import RoomList from "@/app/components/RoomList";

export default async function RoomsPage() {
  const rooms = await getRooms();
  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc" }}>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg,#0f172a 0%,#1a2744 100%)",
        padding: "80px 24px 100px",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=60)`,
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: 0.18
        }} />
        <div style={{ position: "relative", maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <span style={{ background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.4)", borderRadius: 50, padding: "6px 18px", color: "#6ee7b7", fontSize: "0.78rem", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" as const }}>
            🏢 Espaces disponibles
          </span>
          <h1 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 900, color: "white", margin: "20px 0 16px", letterSpacing: -1, lineHeight: 1.1 }}>
            Salles & espaces
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", lineHeight: 1.7, margin: 0 }}>
            Trouvez la salle idéale pour votre session, consultez le planning et la capacité en temps réel.
          </p>
          {/* Mini stats */}
          <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 32, flexWrap: "wrap" as const }}>
            {[
              { icon: "🏢", val: rooms.length, label: "salles" },
              { icon: "✅", val: rooms.filter((r: any) => r.disponible !== false).length, label: "disponibles" },
              { icon: "🎤", val: rooms.reduce((acc: number, r: any) => acc + (r.sessions?.length || 0), 0), label: "sessions planifiées" },
            ].map((s, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", borderRadius: 14, padding: "12px 24px", textAlign: "center" }}>
                <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "white" }}>{s.icon} {s.val}</div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.78rem" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "-40px auto 0", padding: "0 20px 80px", position: "relative" }}>
        <RoomList initialRooms={rooms} />
      </div>
    </div>
  );
  
}
