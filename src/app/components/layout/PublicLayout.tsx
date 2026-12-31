import { useState, useEffect } from "react";
import { useNavigate, useLocation, Outlet } from "react-router";
import { Menu, X, Phone, Mail, MapPin, Heart } from "lucide-react";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useOverlay } from "../../hooks/useOverlay";
import { PageScroll } from "../shared/PageScroll";

export function PublicLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const menuOpen = mobileOpen && !isDesktop;
  const closeMenu = () => setMobileOpen(false);

  useOverlay(menuOpen, closeMenu);

  const navLinks = [
    { label: "Utama", path: "/" },
    { label: "Perkhidmatan", path: "/perkhidmatan" },
    { label: "Soalan Lazim", path: "/faq" },
    { label: "Hubungi", path: "/hubungi" },
  ];

  const isActive = (path: string) => location.pathname === path;
  const isHome = location.pathname === "/";

  // Solid cream bar; a hairline appears once the reader scrolls past the top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Brand is white while floating over the dark hero photo; dark once scrolled
  // or on inner (light) pages.
  const overHero = isHome && !scrolled;
  const brandColor = overHero ? "#FFFFFF" : "#17171A";
  const brandSub = overHero ? "rgba(255,255,255,0.6)" : "#9A988F";

  return (
    <div
      className={`min-h-svh flex flex-col relative ${!isHome ? "spatial-ui" : ""}`}
      style={{ fontFamily: "var(--font-sans)", background: "var(--background)" }}
    >
      <PageScroll />

      {/* Tap-away backdrop behind the mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 menu-backdrop" style={{ background: "rgba(6,15,51,0.45)" }} onClick={closeMenu} aria-hidden="true" />
      )}

      {/* Header — floating pill nav on desktop, solid bar on phones once off the hero */}
      <header className={`fixed top-0 left-0 right-0 z-50 ${overHero ? "" : "mobile-bar"}`}>
        <div className="max-w-7xl mx-auto w-full px-5 md:px-6 py-3 md:pt-5 md:pb-0 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <button onClick={() => navigate("/")} className="flex items-center gap-2.5 leading-none flex-shrink-0">
            <span className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#0A2FA6" }}>
              <Heart className="w-4 h-4 text-white" fill="currentColor" />
            </span>
            <span className="flex flex-col items-start">
              <span className="font-display text-[19px] font-semibold tracking-tight transition-colors" style={{ color: brandColor }}>
                i-Share
              </span>
              <span className="transition-colors" style={{ color: brandSub, letterSpacing: "0.3em", fontSize: "9px", fontWeight: 600 }}>
                UTHM
              </span>
            </span>
          </button>

          {/* Center pill nav */}
          <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.6)", boxShadow: "0 8px 24px rgba(23,23,26,0.10)" }}>
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
                  style={active ? { background: "#0A2FA6", color: "#fff" } : { background: "transparent", color: "#17171A" }}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Login pill */}
          <div className="hidden md:flex items-center flex-shrink-0">
            <button
              onClick={() => navigate("/login")}
              className="px-6 h-11 rounded-full font-semibold text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "#0A2FA6", color: "#FFFFFF", boxShadow: "0 8px 20px rgba(10,47,166,0.25)" }}
            >
              Log Masuk
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden w-11 h-11 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.92)", color: "#0A2FA6", boxShadow: "0 8px 24px rgba(23,23,26,0.10)" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <nav id="mobile-menu" aria-label="Menu utama" className="menu-panel absolute left-4 right-4 top-full mt-2 p-4 space-y-1.5 rounded-[24px]" style={{ background: "#FFFFFF", border: "1px solid var(--paper-line)", boxShadow: "0 12px 32px rgba(23,23,26,0.12)" }}>
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => { navigate(link.path); closeMenu(); }}
                className="block w-full text-left px-5 h-12 rounded-full text-[15px] font-semibold"
                style={isActive(link.path) ? { background: "#0A2FA6", color: "#fff" } : { color: "#17171A" }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => { navigate("/login"); closeMenu(); }}
              className="w-full h-12 rounded-full mt-2 font-semibold text-[15px]"
              style={{ background: "#0A2FA6", color: "#fff" }}
            >
              Log Masuk
            </button>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className={`flex-1 ${!isHome ? "pt-20 md:pt-28" : ""}`}>
        <Outlet />
      </main>

      {/* Footer — light, newsletter + columns */}
      <footer style={{ background: "var(--background)", borderTop: "1px solid var(--paper-line)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12">
            {/* Newsletter */}
            <div>
              <button onClick={() => navigate("/")} className="flex items-center gap-2.5 mb-6">
                <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#0A2FA6" }}>
                  <Heart className="w-4 h-4 text-white" fill="currentColor" />
                </span>
                <span className="font-display text-xl font-semibold text-[#17171A]">i-Share</span>
              </button>
              <h3 className="border-b-0 pb-0 mb-0 font-display font-semibold text-[#17171A] text-[26px] md:text-[32px] leading-tight max-w-sm">
                Langgan berita<br />i-Share hari ini.
              </h3>
              <div className="flex items-center gap-2 mt-6 max-w-md">
                <input
                  type="email"
                  placeholder="E-mel anda"
                  className="flex-1 min-w-0 h-12 px-5 rounded-full text-sm outline-none"
                  style={{ background: "var(--surface)", border: "1px solid var(--paper-line)", color: "#17171A" }}
                />
                <button className="h-12 px-6 rounded-full font-semibold text-sm flex-shrink-0" style={{ background: "#0A2FA6", color: "#fff" }}>
                  Langgan
                </button>
              </div>
              <p className="text-xs text-[#9A988F] mt-3">Tiada spam. Hanya kemas kini bermakna.</p>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#9A988F] block mb-5">Pautan Utama</span>
                <ul className="space-y-3">
                  {[
                    { label: "Utama", path: "/" },
                    { label: "Perkhidmatan", path: "/perkhidmatan" },
                    { label: "Soalan Lazim", path: "/faq" },
                    { label: "Hubungi", path: "/hubungi" },
                  ].map((l) => (
                    <li key={l.path}>
                      <button onClick={() => navigate(l.path)} className="text-sm text-[#6B6A66] hover:text-[#0A2FA6] transition-colors text-left max-md:py-1.5">{l.label}</button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#9A988F] block mb-5">Sumbangan</span>
                <ul className="space-y-3">
                  {[
                    { label: "Semak Sumbangan", path: "/sejarah-sumbangan" },
                    { label: "Potongan Gaji", path: "/potongan-gaji" },
                    { label: "Log Masuk Pentadbir", path: "/login" },
                  ].map((l) => (
                    <li key={l.path}>
                      <button onClick={() => navigate(l.path)} className="text-sm text-[#6B6A66] hover:text-[#0A2FA6] transition-colors text-left max-md:py-1.5">{l.label}</button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#9A988F] block mb-5">Hubungi</span>
                <ul className="space-y-4">
                  <li className="flex items-start gap-2.5 text-sm text-[#6B6A66]">
                    <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#0A2FA6]" />
                    <span>UTHM, 86400 Parit Raja, Batu Pahat, Johor</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-sm text-[#6B6A66]">
                    <Phone className="w-4 h-4 flex-shrink-0 text-[#0A2FA6]" />
                    <span>+607-453 7000</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-sm text-[#6B6A66]">
                    <Mail className="w-4 h-4 flex-shrink-0 text-[#0A2FA6]" />
                    <span>eprihatin@uthm.edu.my</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 md:mt-14 pt-6 flex flex-col md:flex-row items-center text-center justify-between gap-3" style={{ borderTop: "1px solid var(--paper-line)" }}>
            <p className="text-xs text-[#9A988F]">© 2025 Sistem i-Share UTHM — Hak Cipta Terpelihara.</p>
            <p className="text-[10px] uppercase tracking-widest text-[#B4B2AD]">Pejabat Hal Ehwal Pelajar UTHM</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
