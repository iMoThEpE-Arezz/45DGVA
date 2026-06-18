import { forwardRef } from "react";
import { Phone, Mail, Instagram, MapPin } from "lucide-react";
import { ASSETS, CONTACT, useLang } from "../i18n";

const baseStyle = {
  width: 1000,
  height: 600,
  fontFamily: "Outfit, sans-serif",
};

export const BusinessCardRecto = forwardRef((_, ref) => {
  const { t } = useLang();
  return (
    <div
      ref={ref}
      style={{
        ...baseStyle,
        background:
          "radial-gradient(circle at 78% 22%, rgba(122,16,16,0.5), transparent 55%), linear-gradient(135deg, #0c0c0d 0%, #050505 60%, #0a0a0a 100%)",
      }}
      className="relative overflow-hidden"
    >
      <div
        style={{ borderColor: "rgba(212,175,55,0.35)" }}
        className="absolute inset-[26px] border rounded-2xl"
      />
      <div className="absolute inset-0 flex flex-col justify-between p-16">
        <div className="flex items-center gap-6">
          <img src={ASSETS.logo} alt="" style={{ height: 130 }} className="w-auto" crossOrigin="anonymous" />
          <div>
            <p className="font-display" style={{ fontSize: 58, lineHeight: 1, fontWeight: 600, color: "#e3c45f" }}>
              45 Detailing
            </p>
            <p style={{ letterSpacing: "0.5em", fontSize: 18, color: "#d4af37", marginTop: 8 }} className="font-mono">
              GVA · GENÈVE
            </p>
          </div>
        </div>

        <div>
          <div style={{ height: 1, width: 120, background: "rgba(212,175,55,0.5)", marginBottom: 22 }} />
          <p className="font-display" style={{ fontSize: 34, color: "#f5f3ee", fontStyle: "italic" }}>
            {t.card.role}
          </p>
          <p style={{ fontSize: 20, color: "#9a968d", marginTop: 10, letterSpacing: "0.06em" }}>
            {t.card.tagline}
          </p>
        </div>

        <div className="flex items-center justify-between" style={{ color: "#d4af37", fontSize: 20 }}>
          <span className="font-mono">{CONTACT.instagram}</span>
          <span className="font-mono">{t.card.city}</span>
        </div>
      </div>
    </div>
  );
});
BusinessCardRecto.displayName = "BusinessCardRecto";

export const BusinessCardVerso = forwardRef((_, ref) => {
  const { t } = useLang();
  const items = [
    { icon: Phone, value: CONTACT.phone },
    { icon: Mail, value: CONTACT.email },
    { icon: Instagram, value: CONTACT.instagram },
    { icon: MapPin, value: t.card.city },
  ];
  return (
    <div
      ref={ref}
      style={{
        ...baseStyle,
        background:
          "radial-gradient(circle at 20% 80%, rgba(212,175,55,0.12), transparent 50%), linear-gradient(135deg, #0a0a0a 0%, #050505 100%)",
      }}
      className="relative overflow-hidden"
    >
      <img
        src={ASSETS.logo}
        alt=""
        crossOrigin="anonymous"
        style={{ height: 460, right: -90, top: 70, opacity: 0.06 }}
        className="absolute w-auto"
      />
      <div className="absolute inset-0 flex flex-col justify-center p-16">
        <p className="font-mono" style={{ fontSize: 16, letterSpacing: "0.3em", color: "#d4af37", marginBottom: 28 }}>
          CONTACT
        </p>
        <div className="flex flex-col gap-7">
          {items.map((it, i) => (
            <div key={i} className="flex items-center gap-5">
              <div
                style={{ width: 56, height: 56, background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)" }}
                className="rounded-xl flex items-center justify-center"
              >
                <it.icon size={24} color="#d4af37" />
              </div>
              <span style={{ fontSize: 26, color: "#f5f3ee" }}>{it.value}</span>
            </div>
          ))}
        </div>
        <div style={{ height: 1, width: "100%", background: "rgba(255,255,255,0.08)", margin: "34px 0 20px" }} />
        <p style={{ fontSize: 18, color: "#9a968d", letterSpacing: "0.04em" }}>{t.card.services}</p>
      </div>
    </div>
  );
});
BusinessCardVerso.displayName = "BusinessCardVerso";
