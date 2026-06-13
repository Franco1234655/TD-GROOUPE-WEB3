"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const SLIDES = [
  {
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80",
    title: "Gérez vos événements Web3",
    sub: "La plateforme tout-en-un pour organiser, diffuser et analyser vos conférences et meetups blockchain.",
    cta: "/events", ctaLabel: "Voir les événements"
  },
  {
    img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1600&q=80",
    title: "Des sessions en direct",
    sub: "Interagissez avec vos participants en temps réel : questions, votes, planning dynamique.",
    cta: "/planning", ctaLabel: "Voir le planning"
  },
  {
    img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&q=80",
    title: "Salles & espaces connectés",
    sub: "Trouvez la salle idéale pour votre session et consultez la disponibilité en un clin d'œil.",
    cta: "/rooms", ctaLabel: "Explorer les salles"
  },
];

const FEATURES = [
  { emoji: "⚡", title: "Temps réel", desc: "Planning mis à jour en direct. Vos participants voient les changements instantanément." },
  { emoji: "🔒", title: "Sécurité Web3", desc: "Authentification avancée et gestion des rôles admin pour protéger vos données." },
  { emoji: "📊", title: "Statistiques", desc: "Tableaux de bord complets : présence, sessions populaires, salles utilisées." },
  { emoji: "💬", title: "Q&A interactif", desc: "Vos participants posent leurs questions et votent pour les meilleures en live." },
  { emoji: "📅", title: "Multi-événements", desc: "Gérez plusieurs conférences simultanément avec un tableau de bord unifié." },
  { emoji: "🌍", title: "Multi-lieux", desc: "Événements en présentiel, en ligne ou hybrides — tout dans la même interface." },
];

const TESTIMONIALS = [
  { name: "Rakoto Andry", role: "Organisateur, Web3 Summit Tana", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80", text: "EventSync a transformé notre façon d'organiser les conférences. Le planning en temps réel a vraiment impressionné nos participants !" },
  { name: "Miora Rasolofo", role: "CTO, DeFi Madagascar", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=80&q=80", text: "Interface intuitive, gestion des salles parfaite. On a géré 12 sessions simultanées sans aucun problème." },
  { name: "Jean-Luc Razafy", role: "Dev Lead, BlockchainHub", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80", text: "Le module Q&A en direct a créé une vraie dynamique avec notre audience. Les participants adorent !" },
];

const GALLERY = [
  "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&q=80",
  "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80",
  "https://images.unsplash.com/photo-1558008258-3256797b43f3?w=600&q=80",
  "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&q=80",
  "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
  "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&q=80",
];

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const startAnimation = () => {
      if (started.current) return;
      started.current = true;
      let start = 0;
      const step = Math.max(target / 60, 1);
      const timer = setInterval(() => {
        start += step;
        if (start >= target) { setCount(target); clearInterval(timer); }
        else setCount(Math.floor(start));
      }, 16);
    };

    if (typeof IntersectionObserver === "undefined") {
      startAnimation();
      return;
    }

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        startAnimation();
        obs.disconnect();
      }
    }, { threshold: 0 });

    if (ref.current) obs.observe(ref.current);

    // Fallback: if for any reason the observer never fires (e.g. element
    // already in view on mount in some browsers), start after a short delay.
    const fallback = setTimeout(startAnimation, 800);

    return () => { obs.disconnect(); clearTimeout(fallback); };
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", overflowX: "hidden" }}>

      {/* ── HERO SLIDER ── */}
      <div style={{ position: "relative", height: "92vh", minHeight: 560, overflow: "hidden" }}>
        {SLIDES.map((s, i) => (
          <div key={i} style={{
            position: "absolute", inset: 0,
            backgroundImage: `url(${s.img})`,
            backgroundSize: "cover", backgroundPosition: "center",
            opacity: i === slide ? 1 : 0,
            transition: "opacity 1s ease",
          }}>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 100%)" }} />
          </div>
        ))}
        <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 24px" }}>
          <div style={{ background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.4)", borderRadius: 50, padding: "6px 20px", color: "#93c5fd", fontSize: "0.8rem", fontWeight: 700, letterSpacing: 2, marginBottom: 20, textTransform: "uppercase" }}>
            🚀 Plateforme Web3 Events
          </div>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,4rem)", fontWeight: 900, color: "white", margin: "0 0 20px", lineHeight: 1.1, maxWidth: 800, letterSpacing: -1 }}>
            {SLIDES[slide].title}
          </h1>
          <p style={{ color: "rgba(255,255,255,0.82)", fontSize: "clamp(1rem,2vw,1.25rem)", maxWidth: 600, lineHeight: 1.7, marginBottom: 36 }}>
            {SLIDES[slide].sub}
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
            <Link href={SLIDES[slide].cta} style={{ background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", color: "white", padding: "14px 32px", borderRadius: 50, fontWeight: 700, fontSize: "1rem", textDecoration: "none", boxShadow: "0 8px 25px rgba(59,130,246,0.45)", transition: "transform 0.2s" }}>
              {SLIDES[slide].ctaLabel} →
            </Link>
            <Link href="/admin/login" style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.3)", color: "white", padding: "14px 32px", borderRadius: 50, fontWeight: 600, fontSize: "1rem", textDecoration: "none" }}>
              Espace Admin
            </Link>
          </div>
        </div>
        {/* Dots */}
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 10, zIndex: 3 }}>
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? 28 : 10, height: 10, borderRadius: 5, background: i === slide ? "white" : "rgba(255,255,255,0.4)", border: "none", cursor: "pointer", transition: "all 0.3s" }} />
          ))}
        </div>
        {/* Arrows */}
        <button onClick={() => setSlide(s => (s - 1 + SLIDES.length) % SLIDES.length)} style={{ position: "absolute", left: 24, top: "50%", transform: "translateY(-50%)", zIndex: 3, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: "50%", width: 52, height: 52, color: "white", fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
        <button onClick={() => setSlide(s => (s + 1) % SLIDES.length)} style={{ position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)", zIndex: 3, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: "50%", width: 52, height: 52, color: "white", fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
      </div>

      {/* ── STATS ── */}
      <div style={{ background: "linear-gradient(135deg,#0f172a,#1e293b)", padding: "64px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 40, textAlign: "center" }}>
          {[{ n: 500, s: "+", label: "Événements" }, { n: 50, s: "k+", label: "Participants" }, { n: 120, s: "+", label: "Salles" }, { n: 99, s: "%", label: "Satisfaction" }].map((item, i) => (
            <div key={i}>
              <div style={{ fontSize: "3rem", fontWeight: 900, color: "#3b82f6", lineHeight: 1 }}><Counter target={item.n} suffix={item.s} /></div>
              <div style={{ color: "#94a3b8", marginTop: 8, fontSize: "0.95rem" }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <div style={{ padding: "96px 24px", background: "#f8fafc" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ textAlign: "center", color: "#3b82f6", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", fontSize: "0.8rem", marginBottom: 12 }}>Pourquoi EventSync ?</p>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 800, color: "#0f172a", margin: "0 auto 56px", maxWidth: 600, lineHeight: 1.2 }}>Tout ce dont vous avez besoin</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 28 }}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{ background: "white", borderRadius: 20, padding: "32px 28px", border: "1px solid #e2e8f0", boxShadow: "0 4px 20px rgba(0,0,0,0.04)", transition: "all 0.3s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 50px rgba(59,130,246,0.12)"; (e.currentTarget as HTMLDivElement).style.borderColor = "#bfdbfe"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ""; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.04)"; (e.currentTarget as HTMLDivElement).style.borderColor = "#e2e8f0"; }}>
                <div style={{ fontSize: "2.2rem", marginBottom: 16 }}>{f.emoji}</div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0f172a", margin: "0 0 10px" }}>{f.title}</h3>
                <p style={{ color: "#64748b", lineHeight: 1.7, margin: 0, fontSize: "0.95rem" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── VIDEO PROMO ── */}
      <div style={{ background: "linear-gradient(135deg,#1e293b,#0f172a)", padding: "96px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <p style={{ color: "#3b82f6", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", fontSize: "0.8rem", marginBottom: 12 }}>Vidéo de présentation</p>
            <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 800, color: "white", margin: "0 0 20px", lineHeight: 1.2 }}>Découvrez EventSync en action</h2>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, marginBottom: 32 }}>Regardez comment des milliers d'organisateurs utilisent EventSync pour créer des expériences mémorables — de la création de l'événement à l'analyse post-conférence.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {["✅ Création d'événement en 5 minutes", "✅ Gestion des sessions en temps réel", "✅ Tableau de bord analytique complet"].map((item, i) => (
                <div key={i} style={{ color: "#cbd5e1", fontSize: "0.95rem" }}>{item}</div>
              ))}
            </div>
          </div>
          <div style={{ borderRadius: 20, overflow: "hidden", position: "relative", aspectRatio: "16/9", background: "#0f172a", boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>
            <iframe
              src="https://www.youtube.com/embed/7oLaD5_QQSQ?autoplay=0&rel=0&modestbranding=1"
              title="EventSync Demo"
              style={{ width: "100%", height: "100%", border: "none" }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* ── GALLERY ── */}
      <div style={{ padding: "96px 24px", background: "white" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ textAlign: "center", color: "#3b82f6", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", fontSize: "0.8rem", marginBottom: 12 }}>Nos événements</p>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 800, color: "#0f172a", margin: "0 auto 48px" }}>Ils font confiance à EventSync</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
            {GALLERY.map((url, i) => (
              <div key={i} style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "16/10", position: "relative" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "scale(1.03)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ""; }}
                style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "16/10", transition: "transform 0.3s" }}>
                <img src={url} alt={`Event ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TESTIMONIALS ── */}
      <div style={{ background: "#f8fafc", padding: "96px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ textAlign: "center", color: "#3b82f6", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", fontSize: "0.8rem", marginBottom: 12 }}>Témoignages</p>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 800, color: "#0f172a", margin: "0 auto 48px" }}>Ce que disent nos utilisateurs</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 28 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} style={{ background: "white", borderRadius: 20, padding: 28, border: "1px solid #e2e8f0", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                <div style={{ fontSize: "2rem", color: "#fbbf24", marginBottom: 16 }}>★★★★★</div>
                <p style={{ color: "#374151", lineHeight: 1.8, marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <img src={t.avatar} alt={t.name} style={{ width: 46, height: 46, borderRadius: "50%", objectFit: "cover" }} />
                  <div>
                    <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "0.9rem" }}>{t.name}</div>
                    <div style={{ color: "#64748b", fontSize: "0.78rem" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FAQ ── */}
      <div style={{ background: "white", padding: "96px 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p style={{ textAlign: "center", color: "#3b82f6", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", fontSize: "0.8rem", marginBottom: 12 }}>FAQ</p>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 800, color: "#0f172a", margin: "0 auto 48px" }}>Questions fréquentes</h2>
          {[
            { q: "Comment créer un événement ?", a: "Connectez-vous à l'espace Admin, accédez à la section Événements et cliquez sur \"Créer\". Remplissez les informations et publiez en un clic." },
            { q: "Peut-on gérer plusieurs événements simultanément ?", a: "Oui ! EventSync est conçu pour gérer des dizaines d'événements en parallèle avec des tableaux de bord séparés." },
            { q: "Les sessions sont-elles visibles en temps réel ?", a: "Absolument. Le planning se met à jour instantanément pour tous les participants connectés, sans rechargement." },
            { q: "Comment fonctionne le système de Q&A ?", a: "Les participants soumettent leurs questions depuis la page de la session. Les autres peuvent voter pour les meilleures questions." },
            { q: "Est-ce que c'est gratuit ?", a: "La consultation des événements est gratuite. L'espace admin est réservé aux organisateurs enregistrés." },
          ].map((item, i) => (
            <div key={i} style={{ borderBottom: "1px solid #e2e8f0", padding: "20px 0" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ width: "100%", background: "none", border: "none", textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <span style={{ fontWeight: 700, color: "#0f172a", fontSize: "1rem" }}>{item.q}</span>
                <span style={{ fontSize: "1.4rem", color: "#3b82f6", transition: "transform 0.3s", transform: openFaq === i ? "rotate(45deg)" : "" }}>+</span>
              </button>
              {openFaq === i && (
                <p style={{ color: "#64748b", lineHeight: 1.8, marginTop: 12, marginBottom: 0, paddingLeft: 4 }}>{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA FINAL ── */}
      <div style={{ background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", padding: "96px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 900, color: "white", margin: "0 0 20px", letterSpacing: -1 }}>Prêt à démarrer ?</h2>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.15rem", marginBottom: 40, maxWidth: 500, margin: "0 auto 40px" }}>Rejoignez des centaines d'organisateurs qui font confiance à EventSync.</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/events" style={{ background: "white", color: "#1d4ed8", padding: "16px 40px", borderRadius: 50, fontWeight: 800, fontSize: "1.05rem", textDecoration: "none", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}>Explorer les événements</Link>
          <Link href="/admin/login" style={{ background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.5)", color: "white", padding: "16px 40px", borderRadius: 50, fontWeight: 700, fontSize: "1.05rem", textDecoration: "none" }}>Espace Admin</Link>
        </div>
      </div>
    </div>
  );
}