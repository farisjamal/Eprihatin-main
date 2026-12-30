import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import { Reveal } from "../../components/shared/Reveal";

const CONTACT_INFO = [
  { label: "E-mel", value: "eprihatin@uthm.edu.my" },
  { label: "Telefon", value: "+607-453 7000" },
  { label: "Alamat", value: "Pejabat Hal Ehwal Pelajar, UTHM,\n86400 Parit Raja, Batu Pahat, Johor" },
];

export default function Hubungi() {
  const [sent, setSent] = useState(false);

  const labelCls = "block text-sm font-semibold text-[#17171A] mb-2";
  const inputStyle: React.CSSProperties = {
    width: "100%",
    height: "50px",
    padding: "0 16px",
    borderRadius: "12px",
    background: "#FFFFFF",
    border: "1px solid var(--paper-line)",
    color: "#17171A",
    fontSize: "14px",
    outline: "none",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div style={{ background: "var(--background)" }}>
      <section className="max-w-7xl mx-auto px-5 md:px-6 pt-16 pb-28">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Left — headline + info */}
          <Reveal>
            <h1 className="font-display font-semibold tracking-tight text-[34px] md:text-[60px] leading-[1.02] text-[#17171A]">
              Mari Bina
              <br />
              Masa Depan
              <br />
              Yang Prihatin
            </h1>
            <p className="text-[#6B6A66] leading-relaxed mt-7 max-w-md">
              Kami sedia menjawab pertanyaan anda tentang sumbangan, tabung kebajikan dan potongan gaji. Hubungi pasukan i-Share dan mulakan perjalanan memberi anda.
            </p>

            <div className="mt-14 space-y-8">
              {CONTACT_INFO.map((c) => (
                <div key={c.label}>
                  <p className="text-[#9A988F] text-sm mb-1.5">{c.label}</p>
                  <p className="text-[#17171A] text-lg leading-snug whitespace-pre-line">{c.value}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right — form card */}
          <Reveal delay={120}>
            <div className="rounded-[28px] p-5 md:p-10" style={{ background: "var(--surface)", border: "1px solid var(--paper-line)" }}>
              {sent ? (
                <div className="text-center py-20">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "rgba(22,163,74,0.1)", color: "#16A34A" }}>
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-semibold text-[#17171A] text-xl mb-2">Mesej Dihantar!</h3>
                  <p className="text-[#6B6A66] text-sm max-w-xs mx-auto">Terima kasih. Pasukan kami akan menghubungi anda tidak lama lagi.</p>
                  <button onClick={() => setSent(false)} className="mt-6 px-6 h-11 rounded-full font-semibold text-sm" style={{ background: "#FFFFFF", color: "#0A2FA6", border: "1px solid var(--paper-line)" }}>
                    Hantar Mesej Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelCls}>Nama Penuh</label>
                      <input style={inputStyle} placeholder="Nama penuh anda" required />
                    </div>
                    <div>
                      <label className={labelCls}>Alamat E-mel</label>
                      <input style={inputStyle} type="email" placeholder="E-mel anda" required />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>Subjek</label>
                    <input style={inputStyle} placeholder="Beritahu kami hasrat anda" required />
                  </div>
                  <div>
                    <label className={labelCls}>No. Telefon <span className="text-[#9A988F] font-normal">(Pilihan)</span></label>
                    <input style={inputStyle} placeholder="No. telefon anda" />
                  </div>
                  <div>
                    <label className={labelCls}>Mesej</label>
                    <textarea
                      required
                      placeholder="Taip mesej anda"
                      rows={5}
                      style={{ ...inputStyle, height: "auto", padding: "14px 16px", resize: "vertical" }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full h-14 rounded-full font-semibold text-[15px]"
                    style={{ background: "#0A2FA6", color: "#fff", boxShadow: "0 8px 20px rgba(10,47,166,0.25)" }}
                  >
                    Hantar Mesej
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
