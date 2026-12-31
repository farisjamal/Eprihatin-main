import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Heart, ArrowRight, ArrowUpRight, GraduationCap, Moon, Building2,
  Star, Stethoscope, Wrench, TrendingUp, Users, CheckCircle, Quote,
  ShieldCheck, HandHeart, Plus, Minus
} from "lucide-react";
import { WELFARE_PRODUCTS, PtjType } from "../../data/mockData";
import { Reveal } from "../../components/shared/Reveal";
import { ScrollRevealText } from "../../components/shared/ScrollRevealText";

const CAMPUS_IMAGE = "/hero-uthm.jpg";

const PTJ_TABS: { key: PtjType | "ALL"; label: string; icon: React.ReactNode }[] = [
  { key: "ALL", label: "Semua PTj", icon: <Star className="w-4 h-4" /> },
  { key: "PHEP", label: "Hal Ehwal Pelajar", icon: <GraduationCap className="w-4 h-4" /> },
  { key: "PUSAT_ISLAM", label: "Pusat Islam", icon: <Moon className="w-4 h-4" /> },
  { key: "WAKAF", label: "Wakaf & Endowmen", icon: <Building2 className="w-4 h-4" /> },
  { key: "YAYASAN", label: "Yayasan UTHM", icon: <Star className="w-4 h-4" /> },
  { key: "KESIHATAN", label: "Pusat Kesihatan", icon: <Stethoscope className="w-4 h-4" /> },
  { key: "FAKULTI", label: "Fakulti TDHEPA", icon: <Wrench className="w-4 h-4" /> },
];

const STATS = [
  { label: "Sumbangan Terkumpul", value: "RM 8.2 Juta+", icon: <TrendingUp className="w-5 h-5" /> },
  { label: "Bilangan Penyumbang", value: "12,500+", icon: <Users className="w-5 h-5" /> },
  { label: "Produk Kebajikan Aktif", value: "40+", icon: <CheckCircle className="w-5 h-5" /> },
  { label: "PTj Terlibat", value: "6 PTj", icon: <Building2 className="w-5 h-5" /> },
];

const PILLARS = [
  { icon: <ShieldCheck className="w-7 h-7" />, title: "Telus & Amanah", desc: "Setiap sumbangan direkod dan boleh dijejak dengan jelas." },
  { icon: <HandHeart className="w-7 h-7" />, title: "Impak Nyata", desc: "Bantuan sampai terus kepada pelajar dan komuniti UTHM." },
  { icon: <CheckCircle className="w-7 h-7" />, title: "Mudah Menderma", desc: "FPX, pindahan bank atau potongan gaji dalam beberapa langkah." },
];

const MISSION_TILES = [
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=70", // pelajar / graduan
  "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=700&q=70", // tangan menghulur bantuan
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=700&q=70", // komuniti bekerjasama
];

const MISSION_LABELS = ["Pelajar", "Staf", "Alumni", "Komuniti"];

const PROCESS = [
  {
    no: "1", tag: "Pilih Tabung", title: "Pilih Tabung Kebajikan",
    desc: "Pilih tabung atau dana yang sesuai dengan hasrat sumbangan anda merentas 6 PTj UTHM.",
    img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=70",
  },
  {
    no: "2", tag: "Isi Borang", title: "Lengkapkan Maklumat",
    desc: "Masukkan maklumat peribadi dan jumlah sumbangan yang dikehendaki dengan selamat.",
    img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=70",
  },
  {
    no: "3", tag: "Buat Pembayaran", title: "Bayaran Selamat",
    desc: "Bayar melalui FPX, pindahan bank, atau potongan gaji untuk staf UTHM.",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=70",
  },
  {
    no: "4", tag: "Terima Resit", title: "Resit Automatik",
    desc: "Resit rasmi dan surat pengecualian cukai dijana secara automatik untuk anda.",
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=70",
  },
];

const TESTIMONIALS = [
  { nama: "Penyumbang Demo 01", peranan: "Staf UTHM", quote: "Platform ini memudahkan saya menderma secara bulanan melalui potongan gaji. Proses yang mudah dan telus.", avatar: "D1" },
  { nama: "Penyumbang Demo 02", peranan: "Alumni UTHM", quote: "Sebagai alumni, saya gembira dapat menyumbang untuk generasi pelajar seterusnya melalui sistem yang bersepadu ini.", avatar: "D2" },
  { nama: "Penyumbang Demo 03", peranan: "Industri", quote: "Syarikat kami menyumbang untuk Wakaf Penyelidikan. Surat pengecualian cukai dihasilkan automatik — sangat cekap!", avatar: "D3" },
];

const FAQS = [
  { q: "Bagaimana proses menderma berfungsi?", a: "Pilih tabung kebajikan, lengkapkan borang sumbangan, buat bayaran melalui FPX atau potongan gaji, dan resit rasmi dijana secara automatik untuk anda." },
  { q: "Adakah sumbangan saya layak pengecualian cukai?", a: "Ya. Sumbangan kepada tabung yang layak akan disertakan surat pengecualian cukai LHDN yang dijana secara automatik selepas pembayaran." },
  { q: "Bolehkah staf menderma melalui potongan gaji?", a: "Boleh. Staf UTHM boleh memohon potongan gaji bulanan yang akan diproses dan diluluskan oleh Bendahari." },
  { q: "Bagaimana saya menyemak sejarah sumbangan?", a: "Gunakan halaman 'Semak Sumbangan Saya' dengan memasukkan nombor kad pengenalan anda untuk melihat rekod penuh." },
];

/**
 * Dark timeline whose connecting line fills as the reader scrolls through the
 * section, activating each step (node + card) once it passes viewport centre.
 */
function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [fill, setFill] = useState(0);       // 0..1 line fill
  const [active, setActive] = useState(0);   // count of activated steps

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = vh * 0.55;

      // line fill: how far the section has passed the activation line
      const start = rect.top + rect.height * 0.12;
      const end = rect.top + rect.height * 0.88;
      const p = (center - start) / (end - start);
      setFill(Math.max(0, Math.min(1, p)));

      // activate steps whose node has crossed the centre line
      let count = 0;
      nodeRefs.current.forEach((el) => {
        if (el && el.getBoundingClientRect().top < center) count++;
      });
      setActive(count);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-28" style={{ background: "var(--ink)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="border-b-0 pb-0 mb-6 md:mb-16 text-center font-display font-semibold tracking-tight leading-[1.1] text-[30px] md:text-[48px] text-white">
            Proses di Sebalik
            <br />
            Sumbangan Anda
          </h2>
        </Reveal>

        <div className="relative md:pl-2">
          {/* rail track */}
          <div className="absolute left-[19px] top-6 bottom-6 w-[2px] rounded-full" style={{ background: "rgba(255,255,255,0.12)" }} aria-hidden="true" />
          {/* rail fill */}
          <div
            className="absolute left-[19px] top-6 w-[2px] rounded-full"
            style={{ height: `max(0px, calc(${fill * 100}% - 3rem))`, maxHeight: "calc(100% - 3rem)", background: "linear-gradient(180deg, #4D9FFF, #0A2FA6)", boxShadow: "0 0 16px rgba(77,159,255,0.6)", transition: "height 0.15s linear" }}
            aria-hidden="true"
          />

          <div>
            {PROCESS.map((step, i) => {
              const on = i < active;
              return (
                <div key={step.no} className="relative md:min-h-screen py-8 md:py-0 grid gap-5 md:gap-10 md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1.05fr)_minmax(0,0.95fr)] items-center content-center">
                  {/* rail pill label */}
                  <div ref={(el) => { nodeRefs.current[i] = el; }} className="flex items-center gap-3">
                    <div
                      className="flex items-center gap-3 pl-1 pr-5 py-1.5 rounded-full"
                      style={{
                        background: on ? "#FFFFFF" : "rgba(255,255,255,0.05)",
                        border: on ? "1px solid transparent" : "1px solid rgba(255,255,255,0.12)",
                        boxShadow: on ? "0 8px 24px rgba(10,47,166,0.35)" : "none",
                        transition: "all 0.45s cubic-bezier(0.22,1,0.36,1)",
                      }}
                    >
                      <span
                        className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                        style={{
                          background: on ? "#0A2FA6" : "rgba(255,255,255,0.10)",
                          color: on ? "#fff" : "rgba(255,255,255,0.55)",
                          boxShadow: on ? "0 0 20px rgba(77,159,255,0.6)" : "none",
                          transition: "all 0.45s ease",
                        }}
                      >
                        {step.no}
                      </span>
                      <span className="text-sm font-semibold whitespace-nowrap" style={{ color: on ? "#17171A" : "rgba(255,255,255,0.7)", transition: "color 0.45s ease" }}>
                        {step.tag}
                      </span>
                    </div>
                  </div>

                  {/* representative image */}
                  <div
                    className="ml-14 md:ml-0 rounded-[20px] md:rounded-[28px] overflow-hidden h-52 sm:h-72 md:h-[70vh]"
                    style={{
                      opacity: on ? 1 : 0.4,
                      transform: on ? "scale(1)" : "scale(0.94)",
                      filter: on ? "grayscale(0)" : "grayscale(0.5)",
                      boxShadow: on ? "0 24px 60px rgba(0,0,0,0.45)" : "none",
                      transition: "all 0.6s cubic-bezier(0.22,1,0.36,1)",
                    }}
                  >
                    <img
                      src={step.img}
                      alt={step.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = CAMPUS_IMAGE; }}
                    />
                  </div>

                  {/* text */}
                  <div
                    className="ml-14 md:ml-0 md:col-start-2 lg:col-start-auto"
                    style={{
                      opacity: on ? 1 : 0.45,
                      transform: on ? "translateY(0)" : "translateY(10px)",
                      transition: "all 0.6s cubic-bezier(0.22,1,0.36,1)",
                    }}
                  >
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#8FB0FF]">Langkah {step.no}</span>
                    <h3 className="font-display font-semibold text-white text-2xl md:text-[40px] mt-2 mb-2 md:mb-4 leading-[1.1]">{step.title}</h3>
                    <p className="text-[15px] md:text-base text-white/60 leading-relaxed max-w-md">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<PtjType | "ALL">("ALL");
  const [openFaq, setOpenFaq] = useState<number>(0);

  const filteredProducts = activeTab === "ALL"
    ? WELFARE_PRODUCTS.filter((p) => p.status === "Aktif").slice(0, 6)
    : WELFARE_PRODUCTS.filter((p) => p.ptj === activeTab && p.status === "Aktif").slice(0, 6);

  const formatRM = (n: number) =>
    new Intl.NumberFormat("ms-MY", { style: "currency", currency: "MYR", maximumFractionDigits: 0 }).format(n);

  return (
    <div style={{ background: "var(--background)" }}>
      {/* ============ HERO — full-bleed photo, overlaid headline ============ */}
      <section className="relative min-h-svh flex flex-col justify-end overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${CAMPUS_IMAGE})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(6,15,51,0.35) 0%, rgba(6,15,51,0.05) 35%, rgba(6,15,51,0.75) 100%)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-6 pt-24 pb-10 md:pb-16 lg:pb-24">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 md:gap-10">
            <div className="max-w-3xl">
              <span className="animate-hero-item hero-delay-1 inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5 md:mb-7 text-white text-xs font-semibold tracking-wide"
                style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.25)", backdropFilter: "blur(8px)" }}>
                <Heart className="w-3.5 h-3.5" fill="currentColor" />
                Platform Kebajikan Rasmi UTHM
              </span>
              <h1 className="animate-hero-item hero-delay-2 text-white font-display font-semibold leading-[1.02] tracking-tight text-[clamp(26px,8.8vw,52px)] md:text-[76px] lg:text-[88px]">
                Memberi bantuan,
                <br />
                membina harapan
              </h1>
              <button
                onClick={() => navigate("/perkhidmatan")}
                className="animate-hero-item hero-delay-3 group mt-7 md:mt-9 inline-flex items-center gap-4 pl-7 pr-2 py-2 rounded-full font-semibold text-[15px] transition-transform hover:-translate-y-0.5"
                style={{ background: "#fff", color: "#17171A" }}
              >
                Mula Menderma
                <span className="w-11 h-11 rounded-full flex items-center justify-center transition-transform group-hover:rotate-45" style={{ background: "#0A2FA6", color: "#fff" }}>
                  <ArrowRight className="w-5 h-5" />
                </span>
              </button>
            </div>

            <p className="animate-hero-item hero-delay-4 text-white/80 text-sm leading-relaxed max-w-xs lg:text-right lg:pb-3">
              Membina masa depan komuniti UTHM melalui sumbangan yang telus, selamat dan bermakna.
            </p>
          </div>
        </div>
      </section>

      {/* ============ MISSION — two-tone heading + pillars ============ */}
      <section className="py-16 md:py-32" style={{ background: "var(--background)" }}>
        <div className="max-w-5xl mx-auto px-6 text-center">
          <ScrollRevealText
            text="Kami komited memperkasa kesejahteraan pelajar, staf dan komuniti UTHM. Menyatukan setiap sumbangan menjadi bantuan yang nyata dan telus."
            className="border-b-0 pb-0 mb-0 font-display font-semibold tracking-tight leading-[1.15] md:leading-[1.12] text-[26px] md:text-[46px]"
          />

          <Reveal>
            <p className="mt-12 md:mt-16 mb-8 md:mb-10 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-[#6B6A66]">
              Kuasa Di Sebalik Perubahan
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-3xl mx-auto">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 120} className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5" style={{ border: "1.5px solid var(--paper-line)", color: "#0A2FA6" }}>
                  {p.icon}
                </div>
                <h3 className="font-display font-semibold text-[#17171A] text-lg mb-1.5">{p.title}</h3>
                <p className="text-sm text-[#6B6A66] leading-relaxed">{p.desc}</p>
              </Reveal>
            ))}
          </div>

          {/* image tiles */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-5 mt-12 md:mt-16">
            {MISSION_TILES.map((tile, i) => (
              <Reveal key={i} delay={i * 120} className="rounded-[14px] sm:rounded-[20px] overflow-hidden">
                <img
                  src={tile}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover"
                  style={{ aspectRatio: "4 / 5" }}
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = CAMPUS_IMAGE; }}
                />
              </Reveal>
            ))}
          </div>

          {/* beneficiary labels */}
          <Reveal>
            <div className="flex flex-wrap items-center justify-center gap-x-6 md:gap-x-10 gap-y-3 mt-8 md:mt-10">
              {MISSION_LABELS.map((label) => (
                <span key={label} className="flex items-center gap-2 text-[#6B6A66] font-display font-medium text-base md:text-lg">
                  <span className="text-[#C9C7C1]">[</span>
                  {label}
                  <span className="text-[#C9C7C1]">]</span>
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ SERVICES — gray cards, blue tiles ============ */}
      <section className="py-16 md:py-24" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          <Reveal>
            <h2 className="border-b-0 pb-0 mb-0 text-center font-display font-semibold tracking-tight leading-[1.1] text-[32px] md:text-[48px] text-[#17171A]">
              Pilihan Bijak untuk
              <br />
              Komuniti Sejahtera
            </h2>
          </Reveal>

          {/* PTj pill tabs */}
          <div className="swipe-row flex items-center gap-2.5 mt-8 mb-8 md:mt-12 md:mb-12 md:flex-wrap md:justify-center">
            {PTJ_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                aria-pressed={activeTab === tab.key}
                className="flex items-center gap-2 px-5 h-11 flex-shrink-0 rounded-full text-sm font-semibold transition-all"
                style={
                  activeTab === tab.key
                    ? { background: "#0A2FA6", color: "white" }
                    : { background: "#FFFFFF", color: "#17171A", border: "1px solid var(--paper-line)" }
                }
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, idx) => {
              const progress = product.sasaran
                ? Math.min(100, (product.jumlahTerkumpul / product.sasaran) * 100)
                : null;
              return (
                <Reveal key={product.id} delay={(idx % 3) * 100}>
                <div
                  onClick={() => navigate(`/produk/${product.id}`)}
                  className="group cursor-pointer p-5 md:p-7 rounded-[24px] transition-all hover:-translate-y-1"
                  style={{ background: "#FFFFFF", border: "1px solid var(--paper-line)" }}
                >
                  <div className="flex items-start justify-between mb-4 md:mb-6">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl" style={{ background: "#0A2FA6" }}>
                      <span>{product.ikon}</span>
                    </div>
                    <span className="w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:rotate-45" style={{ background: "var(--surface)", color: "#0A2FA6" }}>
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold mb-2" style={{ background: "rgba(10,47,166,0.08)", color: "#0A2FA6" }}>
                    {product.ptjLabel}
                  </span>
                  <h3 className="font-display font-semibold text-[#17171A] text-lg leading-snug mb-2">{product.nama}</h3>
                  <p className="text-sm text-[#6B6A66] leading-relaxed mb-5 line-clamp-2">{product.penerangan}</p>

                  {progress !== null && (
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="font-semibold text-[#17171A]">{formatRM(product.jumlahTerkumpul)}</span>
                        <span className="text-[#6B6A66]">{Math.round(progress)}%</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#EAE8E3" }}>
                        <div className="h-full rounded-full" style={{ width: `${progress}%`, background: "#0A2FA6" }} />
                      </div>
                    </div>
                  )}
                </div>
                </Reveal>
              );
            })}
          </div>

          <div className="text-center mt-8 md:mt-12">
            <button
              onClick={() => navigate("/perkhidmatan")}
              className="group inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full font-semibold text-[15px] transition-transform hover:-translate-y-0.5"
              style={{ background: "#0A2FA6", color: "#fff" }}
            >
              Lihat Semua Produk Kebajikan
              <span className="w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:rotate-45" style={{ background: "#fff", color: "#0A2FA6" }}>
                <ArrowRight className="w-5 h-5" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ============ PROCESS — scroll-driven navy timeline ============ */}
      <ProcessTimeline />

      {/* ============ STATS band ============ */}
      <section className="py-14 md:py-20" style={{ background: "var(--background)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-6">
          {STATS.map((s, i) => (
            <Reveal key={i} delay={i * 90} className="text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(10,47,166,0.08)", color: "#0A2FA6" }}>
                {s.icon}
              </div>
              <p className="font-display font-semibold text-[#0A2FA6] text-2xl md:text-[38px] tracking-tight">{s.value}</p>
              <p className="text-xs text-[#6B6A66] uppercase tracking-wider mt-1.5">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-16 md:py-24" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          <Reveal>
            <h2 className="border-b-0 pb-0 mb-8 md:mb-14 text-center font-display font-semibold tracking-tight leading-[1.1] text-[32px] md:text-[46px] text-[#17171A]">
              Apa Kata Penyumbang Kami
            </h2>
          </Reveal>
          <div className="swipe-row flex gap-4 md:grid md:grid-cols-3 md:gap-6">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={i * 110} className="w-[85%] sm:w-[60%] md:w-auto flex-shrink-0 p-6 md:p-8 rounded-[24px]" style={{ background: "#FFFFFF", border: "1px solid var(--paper-line)" }}>
                <Quote className="w-8 h-8 mb-5 text-[#0A2FA6]" fill="currentColor" />
                <p className="text-[15px] text-[#17171A] leading-relaxed mb-7">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#0A2FA6" }}>{t.avatar}</div>
                  <div>
                    <p className="text-sm font-semibold text-[#17171A]">{t.nama}</p>
                    <p className="text-xs text-[#6B6A66]">{t.peranan}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ — pill accordion ============ */}
      <section className="py-16 md:py-24" style={{ background: "var(--background)" }}>
        <div className="max-w-3xl mx-auto px-5 md:px-6">
          <Reveal className="text-center mb-8 md:mb-12">
            <h2 className="border-b-0 pb-0 mb-6 font-display font-semibold tracking-tight leading-[1.1] text-[32px] md:text-[48px] text-[#17171A]">
              Dapatkan Kepastian
            </h2>
            <button
              onClick={() => navigate("/faq")}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm"
              style={{ background: "#0A2FA6", color: "#fff" }}
            >
              Lihat Semua Soalan
            </button>
          </Reveal>

          <div className="space-y-3 md:space-y-4">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <Reveal
                  key={i}
                  delay={i * 80}
                  className="rounded-[20px] overflow-hidden transition-all"
                  style={open
                    ? { background: "var(--ink)" }
                    : { background: "#FFFFFF", border: "1px solid var(--paper-line)" }}
                >
                  <button
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between gap-4 px-5 md:px-7 py-4 md:py-5 text-left"
                  >
                    <span className={`font-display font-semibold text-base md:text-lg ${open ? "text-white" : "text-[#17171A]"}`}>{f.q}</span>
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${open ? "bg-white/15 text-white" : "text-[#0A2FA6]"}`} style={!open ? { background: "var(--surface)" } : undefined}>
                      {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {open && (
                    <p className="px-5 md:px-7 pb-6 -mt-1 text-sm text-white/70 leading-relaxed">{f.a}</p>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ CTA — photo band ============ */}
      <section className="relative py-24 md:py-44 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: `url(${CAMPUS_IMAGE})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="absolute inset-0" style={{ background: "rgba(6,15,51,0.55)" }} />
        <Reveal className="relative z-10 max-w-3xl mx-auto px-5 md:px-6 text-center">
          <h2 className="border-b-0 pb-0 mb-8 font-display font-semibold tracking-tight leading-[1.05] text-[32px] md:text-[60px] text-white">
            Mulakan Perjalanan
            <br />
            Memberi Anda
          </h2>
          <button
            onClick={() => navigate("/perkhidmatan")}
            className="group inline-flex items-center gap-4 pl-8 pr-2 py-2 rounded-full font-semibold text-[15px]"
            style={{ background: "#fff", color: "#17171A" }}
          >
            Derma Sekarang
            <span className="w-11 h-11 rounded-full flex items-center justify-center transition-transform group-hover:rotate-45" style={{ background: "#0A2FA6", color: "#fff" }}>
              <ArrowRight className="w-5 h-5" />
            </span>
          </button>
        </Reveal>
      </section>
    </div>
  );
}
