import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, CreditCard, FileText, Loader2 } from "lucide-react";
import html2canvas from "html2canvas";
import { useLang } from "../i18n";
import { BusinessCardRecto, BusinessCardVerso } from "./BusinessCard";
import { FlyerRecto, FlyerVerso } from "./Flyer";

async function exportNode(node, filename) {
  if (!node) return;
  await document.fonts.ready;
  const canvas = await html2canvas(node, {
    scale: 3,
    backgroundColor: "#050505",
    useCORS: true,
    logging: false,
  });
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

const DownloadLink = ({ onClick, busy, label, downloading }) => (
  <button
    onClick={onClick}
    disabled={!!busy}
    className="group inline-flex items-center gap-2.5 text-sm font-medium text-neutral-300 hover:text-[var(--c-gold)] transition-colors disabled:opacity-60"
  >
    <span className="w-9 h-9 rounded-full gold-border flex items-center justify-center text-[var(--c-gold)] group-hover:bg-[var(--c-gold)] group-hover:text-black transition-colors">
      {busy ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
    </span>
    {busy ? downloading : label}
  </button>
);

export const Downloads = () => {
  const { t } = useLang();
  const [busy, setBusy] = useState("");
  const refs = {
    cardRecto: useRef(null),
    cardVerso: useRef(null),
    flyerRecto: useRef(null),
    flyerVerso: useRef(null),
  };

  const run = async (key, node, filename) => {
    setBusy(key);
    try {
      await exportNode(node, filename);
    } finally {
      setBusy("");
    }
  };

  const groups = [
    {
      icon: CreditCard,
      title: t.downloads.cardTitle,
      sub: t.downloads.cardSub,
      links: [
        { key: "cardRecto", node: () => refs.cardRecto.current, file: "45DetaillingGeneva-carte-recto.png", label: t.downloads.cardRecto },
        { key: "cardVerso", node: () => refs.cardVerso.current, file: "45DetaillingGeneva-carte-verso.png", label: t.downloads.cardVerso },
      ],
    },
    {
      icon: FileText,
      title: t.downloads.flyerTitle,
      sub: t.downloads.flyerSub,
      hint: t.downloads.foldHint,
      links: [
        { key: "flyerRecto", node: () => refs.flyerRecto.current, file: "45DetaillingGeneva-flyer-recto.png", label: t.downloads.flyerRecto },
        { key: "flyerVerso", node: () => refs.flyerVerso.current, file: "45DetaillingGeneva-flyer-verso.png", label: t.downloads.flyerVerso },
      ],
    },
  ];

  return (
    <section id="downloads" className="relative py-28 md:py-36 bg-[var(--c-bg-2)] grain overflow-hidden">
      <div className="relative max-w-5xl mx-auto px-6 md:px-10">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 bg-[var(--c-gold)]" />
            <span className="overline">{t.downloads.tag}</span>
            <span className="h-px w-10 bg-[var(--c-gold)]" />
          </div>
          <h2 className="font-display text-5xl sm:text-6xl font-semibold text-white">{t.downloads.title}</h2>
          <p className="mt-5 text-neutral-400 max-w-2xl mx-auto">{t.downloads.sub}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {groups.map((g, gi) => (
            <motion.div
              key={gi}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              className="rounded-3xl p-8 bg-gradient-to-b from-[var(--c-bg-3)] to-[var(--c-bg)] border border-[var(--c-gold)]/30 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-center gap-3 mb-1.5">
                <g.icon size={20} className="text-[var(--c-gold)]" />
                <h3 className="font-display text-3xl text-white">{g.title}</h3>
              </div>
              <p className="text-sm text-neutral-400">{g.sub}</p>
              <div className="mt-6 flex flex-col gap-4" data-testid={`download-group-${gi}`}>
                {g.links.map((l) => (
                  <DownloadLink
                    key={l.key}
                    onClick={() => run(l.key, l.node(), l.file)}
                    busy={busy === l.key ? true : ""}
                    label={`${t.downloads.download} · ${l.label}`}
                    downloading={t.downloads.downloading}
                  />
                ))}
              </div>
              {g.hint && <p className="text-xs text-neutral-500 mt-6 leading-relaxed">{g.hint}</p>}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hidden full-size capture nodes (used only to generate the PNGs) */}
      <div style={{ position: "fixed", left: -99999, top: 0, pointerEvents: "none", zIndex: -1 }} aria-hidden>
        <BusinessCardRecto ref={refs.cardRecto} />
        <BusinessCardVerso ref={refs.cardVerso} />
        <FlyerRecto ref={refs.flyerRecto} />
        <FlyerVerso ref={refs.flyerVerso} />
      </div>
    </section>
  );
};
