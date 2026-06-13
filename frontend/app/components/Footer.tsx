import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{
      background: "linear-gradient(135deg,#0f172a 0%,#1e293b 100%)",
      color: "#94a3b8",
      fontFamily: "'Segoe UI',system-ui,sans-serif",
      borderTop: "1px solid rgba(255,255,255,0.06)"
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 32px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 48, marginBottom: 56 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", width: 40, height: 40, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>⬡</div>
              <span style={{ fontSize: "1.3rem", fontWeight: 900, color: "white" }}>EventSync</span>
            </div>
            <p style={{ lineHeight: 1.7, fontSize: "0.88rem", margin: "0 0 20px" }}>
              La plateforme Web3 de référence pour organiser et gérer vos conférences et événements tech à Madagascar et dans le monde.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {["𝕏","in","gh","yt"].map((s, i) => (
                <a key={i} href="#" style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", fontSize: "0.85rem", textDecoration: "none", transition: "all 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(59,130,246,0.3)"; (e.currentTarget as HTMLAnchorElement).style.color = "white"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLAnchorElement).style.color = "#94a3b8"; }}>
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ color: "white", fontWeight: 700, marginBottom: 20, fontSize: "0.9rem", letterSpacing: 0.5 }}>Navigation</h4>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 12 }}>
              {[
                { href: "/", label: "🏠 Accueil" },
                { href: "/events", label: "📅 Événements" },
                { href: "/sessions", label: "🎤 Sessions" },
                { href: "/rooms", label: "🏢 Salles" },
                { href: "/planning", label: "📆 Planning" },
                { href: "/favorites", label: "❤️ Favoris" },
              ].map(({ href, label }) => (
                <Link key={href} href={href} style={{ color: "#94a3b8", textDecoration: "none", fontSize: "0.88rem", transition: "color 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "white"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#94a3b8"; }}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Infos */}
          <div>
            <h4 style={{ color: "white", fontWeight: 700, marginBottom: 20, fontSize: "0.9rem", letterSpacing: 0.5 }}>Informations</h4>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 12 }}>
              {["À propos", "Conditions d'utilisation", "Politique de confidentialité", "Contact", "Support"].map((label, i) => (
                <a key={i} href="#" style={{ color: "#94a3b8", textDecoration: "none", fontSize: "0.88rem", transition: "color 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "white"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#94a3b8"; }}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{ color: "white", fontWeight: 700, marginBottom: 20, fontSize: "0.9rem", letterSpacing: 0.5 }}>Newsletter</h4>
            <p style={{ fontSize: "0.85rem", lineHeight: 1.6, marginBottom: 16 }}>Recevez les dernières actualités Web3 et les prochains événements.</p>
            <div style={{ display: "flex", gap: 8 }}>
              <input placeholder="votre@email.com"
                style={{ flex: 1, padding: "10px 14px", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, background: "rgba(255,255,255,0.06)", color: "white", fontSize: "0.85rem", outline: "none", minWidth: 0 }} />
              <button style={{ padding: "10px 16px", background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", border: "none", borderRadius: 10, color: "white", fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" as const }}>→</button>
            </div>
            <div style={{ marginTop: 24, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 14, padding: "14px 16px" }}>
              <div style={{ color: "white", fontWeight: 700, fontSize: "0.88rem", marginBottom: 6 }}>⚡ Espace Admin</div>
              <p style={{ fontSize: "0.8rem", margin: "0 0 10px" }}>Accédez au tableau de bord de gestion.</p>
              <Link href="/admin/login" style={{ background: "rgba(59,130,246,0.3)", color: "#93c5fd", padding: "7px 14px", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, textDecoration: "none", display: "inline-block" }}>Se connecter →</Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" as const, gap: 12 }}>
          <p style={{ margin: 0, fontSize: "0.82rem" }}>© {new Date().getFullYear()} EventSync — Tous droits réservés.</p>
          <p style={{ margin: 0, fontSize: "0.82rem" }}>Fait avec ❤️ à Madagascar 🇲🇬</p>
        </div>
      </div>
    </footer>
  );
}
