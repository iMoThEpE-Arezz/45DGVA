import { forwardRef } from "react";
import { Phone, Mail, Instagram, MapPin, ArrowRight } from "lucide-react";
import { ASSETS, CONTACT, useLang } from "../i18n";

const stripStyle = { width: 1500, height: 600, fontFamily: "Outfit, sans-serif", display: "flex" };
const panel = { width: 500, height: 600, position: "relative", overflow: "hidden" };
const foldBorder = { borderRight: "2px dashed rgba(212,175,55,0.4)" };

export const FlyerRecto = forwardRef((_, ref) => {
  const { t } = useLang();
  return (
    <div ref={ref} style={stripStyle}>
      {/* Panel 1 — cover / logo */}
      <div
        style={{
          ...panel,
          ...foldBorder,
          background: "linear-gradient(160deg, #0c0c0d 0%, #050505 100%)",
        }}
        className="flex flex-col items-center justify-center text-center p-12"
      >
        <img src={ASSETS.logo} alt="" crossOrigin="anonymous" style={{ height: 150 }} />
        <p className="font-mono" style={{ fontSize: 16, letterSpacing: "0.4em", color: "#d4af37", marginTop: 28 }}>
          {t.flyer.coverKicker.toUpperCase()}
        </p>
        <p
          className="font-display"
          style={{ fontSize: 52, lineHeight: 1.0, fontWeight: 600, marginTop: 14, whiteSpace: "pre-line", color: "#e3c45f" }}
        >
          {t.flyer.coverTitle}
        </p>
        <p style={{ fontSize: 18, color: "#9a968d", marginTop: 18 }}>{t.flyer.coverSub}</p>
        <div
          className="flex items-center gap-2 font-mono"
          style={{ marginTop: 40, color: "#d4af37", fontSize: 16, letterSpacing: "0.15em" }}
        >
          {t.flyer.open} <ArrowRight size={18} />
        </div>
      </div>

      {/* Panel 2 — Ducati / teaser */}
      <div
        style={{
          ...panel,
          ...foldBorder,
          background: "radial-gradient(circle at 50% 30%, rgba(247,192,15,0.12), transparent 60%), #0a0a0a",
        }}
        className="flex flex-col items-center justify-center p-10"
      >
        <p className="font-mono" style={{ fontSize: 14, letterSpacing: "0.3em", color: "#9a968d" }}>
          AUTO · MOTO
        </p>
        <img src={ASSETS.ducati} alt="" crossOrigin="anonymous" style={{ width: "108%", marginTop: 10 }} />
        <p
          className="font-display"
          style={{ fontSize: 30, color: "#f5f3ee", textAlign: "center", fontStyle: "italic", marginTop: 6 }}
        >
          {t.flyer.bullet3}
        </p>
      </div>

      {/* Panel 3 — Mercedes front (outward facing when folded) */}
      <div
        style={{
          ...panel,
          background:
            "radial-gradient(circle at 50% 40%, rgba(122,16,16,0.45), transparent 60%), linear-gradient(180deg, #0c0c0d, #050505)",
        }}
        className="flex flex-col items-center justify-between p-10"
      >
        <p className="font-display" style={{ fontSize: 30, fontWeight: 600, color: "#e3c45f" }}>
          45 Detailing GVA
        </p>
        <img src={ASSETS.mercedes} alt="" crossOrigin="anonymous" style={{ width: "120%" }} />
        <div className="text-center">
          <p style={{ fontSize: 20, color: "#f5f3ee", fontWeight: 600 }}>{CONTACT.phone}</p>
          <p className="font-mono" style={{ fontSize: 16, color: "#d4af37", marginTop: 6 }}>
            {CONTACT.instagram}
          </p>
        </div>
      </div>
    </div>
  );
});
FlyerRecto.displayName = "FlyerRecto";

export const FlyerVerso = forwardRef((_, ref) => {
  const { t } = useLang();
  return (
    <div ref={ref} style={stripStyle}>
      {/* Panel 1 — message */}
      <div
        style={{ ...panel, ...foldBorder, background: "linear-gradient(160deg, #0a0a0a, #050505)" }}
        className="flex flex-col justify-center p-12"
      >
        <p className="font-mono" style={{ fontSize: 14, letterSpacing: "0.3em", color: "#d4af37", marginBottom: 22 }}>
          45 DETAILING GVA
        </p>
        <p
          className="font-display"
          style={{ fontSize: 40, color: "#fff", lineHeight: 1.05, whiteSpace: "pre-line", fontWeight: 600 }}
        >
          {t.flyer.insideTitle}
        </p>
        <p style={{ fontSize: 17, color: "#9a968d", marginTop: 22, lineHeight: 1.6 }}>{t.flyer.insideBody}</p>
      </div>

      {/* Panel 2 — prices */}
      <div
        style={{ ...panel, ...foldBorder, background: "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.1), transparent 55%), #0a0a0a" }}
        className="flex flex-col justify-center p-12"
      >
        <p className="font-mono" style={{ fontSize: 14, letterSpacing: "0.3em", color: "#d4af37", marginBottom: 30 }}>
          {t.flyer.pricesTitle.toUpperCase()}
        </p>
        {[t.flyer.autoFrom, t.flyer.motoFrom, t.flyer.comboFrom].map((line, i) => (
          <div key={i} className="flex items-center gap-4" style={{ marginBottom: 22 }}>
            <span style={{ width: 10, height: 10, borderRadius: 9, background: "#f7c00f" }} />
            <span style={{ fontSize: 26, color: "#f5f3ee" }}>{line}</span>
          </div>
        ))}
        <div style={{ height: 1, background: "rgba(255,255,255,0.08)", margin: "20px 0" }} />
        <p style={{ fontSize: 15, color: "#9a968d" }}>{t.about.f3Body}</p>
      </div>

      {/* Panel 3 — contact */}
      <div
        style={{
          ...panel,
          background: "linear-gradient(180deg, #0c0c0d, #050505)",
        }}
        className="flex flex-col justify-center p-12"
      >
        <img src={ASSETS.logo} alt="" crossOrigin="anonymous" style={{ height: 90, marginBottom: 30 }} />
        {[
          { icon: Phone, v: CONTACT.phone },
          { icon: Mail, v: CONTACT.email },
          { icon: Instagram, v: CONTACT.instagram },
          { icon: MapPin, v: t.flyer.coverKicker },
        ].map((it, i) => (
          <div key={i} className="flex items-center gap-4" style={{ marginBottom: 20 }}>
            <it.icon size={22} color="#d4af37" />
            <span style={{ fontSize: 20, color: "#f5f3ee" }}>{it.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
});
FlyerVerso.displayName = "FlyerVerso";
