import { getEvents } from "@/app/services/eventService";
import EventList from "@/app/components/EventList";

export default async function EventsPage() {
  const events = await getEvents();
  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc" }}>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%)",
        padding: "80px 24px 100px",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=60)`,
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: 0.15
        }} />
        <div style={{ position: "relative", maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <span style={{ background: "rgba(59,130,246,0.2)", border: "1px solid rgba(59,130,246,0.4)", borderRadius: 50, padding: "6px 18px", color: "#93c5fd", fontSize: "0.78rem", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" as const }}>
            📅 Agenda 2025-2026
          </span>
          <h1 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 900, color: "white", margin: "20px 0 16px", letterSpacing: -1, lineHeight: 1.1 }}>
            Découvrir les événements
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", lineHeight: 1.7, margin: 0 }}>
            Conférences, meetups et summits Web3 — trouvez l'événement qui vous correspond.
          </p>
        </div>
      </div>

      {/* Contenu légèrement remonté par rapport au hero */}
      <div style={{ maxWidth: 1200, margin: "-40px auto 0", padding: "0 20px 80px", position: "relative" }}>
        <EventList initialEvents={events} />
      </div>
    </div>
  );
}
