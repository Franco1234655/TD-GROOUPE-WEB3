"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome, faCalendarAlt, faDoorOpen, faHeart, faUserShield, faCubes, faCalendarDays, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";

const NAV = [
  { href: "/", label: "Accueil", icon: faHome },
  { href: "/events", label: "Événements", icon: faCalendarAlt },
  { href: "/sessions", label: "Sessions", icon: faCalendarDays },
  { href: "/rooms", label: "Salles", icon: faDoorOpen },
  { href: "/planning", label: "Planning", icon: faCalendarDays },
  { href: "/favorites", label: "Favoris", icon: faHeart },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header style={{
        position: "sticky", top: 0, zIndex: 1000,
        background: scrolled ? "rgba(15,23,42,0.97)" : "#0f172a",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.3)" : "none",
        transition: "all 0.3s ease",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
            <div style={{ background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", width: 40, height: 40, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(59,130,246,0.4)" }}>
              <FontAwesomeIcon icon={faCubes} style={{ color: "white", fontSize: 18 }} />
            </div>
            <span style={{ fontSize: "1.3rem", fontWeight: 900, background: "linear-gradient(90deg,#fff,#cbd5e1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: -0.5 }}>
              EventSync
            </span>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {NAV.map(({ href, label, icon }) => {
              const active = pathname === href;
              return (
                <Link key={href} href={href} style={{
                  display: "flex", alignItems: "center", gap: 7,
                  padding: "8px 14px", borderRadius: 10,
                  color: active ? "white" : "#94a3b8",
                  background: active ? "rgba(59,130,246,0.2)" : "transparent",
                  fontWeight: active ? 700 : 500, fontSize: "0.88rem",
                  textDecoration: "none", transition: "all 0.2s",
                  border: active ? "1px solid rgba(59,130,246,0.3)" : "1px solid transparent",
                }}>
                  <FontAwesomeIcon icon={icon} style={{ fontSize: 13 }} />
                  {label}
                </Link>
              );
            })}
            <Link href="/admin/login" style={{
              marginLeft: 8,
              display: "flex", alignItems: "center", gap: 8,
              padding: "9px 18px", borderRadius: 50,
              background: "linear-gradient(135deg,#3b82f6,#1d4ed8)",
              color: "white", fontWeight: 700, fontSize: "0.88rem",
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(59,130,246,0.35)",
              transition: "all 0.2s"
            }}>
              <FontAwesomeIcon icon={faUserShield} style={{ fontSize: 13 }} />
              Admin
            </Link>
          </nav>

          {/* Mobile burger */}
          <button onClick={() => setIsOpen(!isOpen)} style={{ display: "none", background: "none", border: "none", color: "white", fontSize: 22, cursor: "pointer", padding: 8 }}
            className="mobile-burger">
            <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div style={{
            background: "#0f172a", borderTop: "1px solid rgba(255,255,255,0.08)",
            padding: "12px 24px 20px"
          }}>
            {[...NAV, { href: "/admin/login", label: "Admin", icon: faUserShield }].map(({ href, label, icon }) => (
              <Link key={href} href={href} onClick={() => setIsOpen(false)}
                style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 0", color: "#cbd5e1", fontSize: "0.95rem", borderBottom: "1px solid rgba(255,255,255,0.06)", textDecoration: "none" }}>
                <FontAwesomeIcon icon={icon} style={{ width: 16 }} />
                {label}
              </Link>
            ))}
          </div>
        )}
      </header>
      <style>{`@media(max-width:900px){nav{display:none!important}.mobile-burger{display:flex!important}}`}</style>
    </>
  );
}
