import { useLayoutEffect, useRef, useState } from "react";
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

// Scaled, responsive preview of a fixed-size design.
const Stage = ({ w, h, children }) => {
  const ref = useRef(null);
  const [scale, setScale] = useState(0.4);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / w);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} style={{ width: "100%", height: h * scale }} className="overflow-hidden rounded-xl">
      <div style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        {children}
      </div>
    </div>
  );
};

const DownloadBtn = ({ onClick, busy, label, downloading }) => (
  <button
    onClick={onClick}
    disabled={!!busy}
    className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full gold-border text-[var(--c-gold)] hover:bg-[var(--c-gold)] hover:text-black transition-colors disabled:opacity-60"
  >
    {busy ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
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

  return (
    <section id="downloads" className="relative py-28 md:py-36 bg-[var(--c-bg-2)] grain overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 bg-[var(--c-gold)]" />
            <span className="overline">{t.downloads.tag}</span>
            <span className="h-px w-10 bg-[var(--c-gold)]" />
          </div>
          <h2 className="font-display text-5xl sm:text-6xl font-semibold text-white">{t.downloads.title}</h2>
          <p className="mt-5 text-neutral-400 max-w-2xl mx-auto">{t.downloads.sub}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Business card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl p-7 md:p-9 bg-[var(--c-bg-3)] gold-border"
          >
            <div className="flex items-center gap-3 mb-2">
              <CreditCard size={20} className="text-[var(--c-gold)]" />
              <h3 className="font-display text-3xl text-white">{t.downloads.cardTitle}</h3>
            </div>
            <p className="text-sm text-neutral-400 mb-7">{t.downloads.cardSub}</p>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <Stage w={1000} h={600}><BusinessCardRecto /></Stage>
                <p className="text-center font-mono text-[0.65rem] uppercase tracking-widest text-neutral-500 mt-3 mb-3">
                  {t.downloads.cardRecto}
                </p>
              </div>
              <div>
                <Stage w={1000} h={600}><BusinessCardVerso /></Stage>
                <p className="text-center font-mono text-[0.65rem] uppercase tracking-widest text-neutral-500 mt-3 mb-3">
                  {t.downloads.cardVerso}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-4" data-testid="card-download-buttons">
              <DownloadBtn
                onClick={() => run("cardRecto", refs.cardRecto.current, "45DetailingGVA-carte-recto.png")}
                busy={busy === "cardRecto" ? true : ""}
                label={`${t.downloads.download} · ${t.downloads.cardRecto}`}
                downloading={t.downloads.downloading}
              />
              <DownloadBtn
                onClick={() => run("cardVerso", refs.cardVerso.current, "45DetailingGVA-carte-verso.png")}
                busy={busy === "cardVerso" ? true : ""}
                label={`${t.downloads.download} · ${t.downloads.cardVerso}`}
                downloading={t.downloads.downloading}
              />
            </div>
          </motion.div>

          {/* Flyer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl p-7 md:p-9 bg-[var(--c-bg-3)] gold-border"
          >
            <div className="flex items-center gap-3 mb-2">
              <FileText size={20} className="text-[var(--c-gold)]" />
              <h3 className="font-display text-3xl text-white">{t.downloads.flyerTitle}</h3>
            </div>
            <p className="text-sm text-neutral-400 mb-7">{t.downloads.flyerSub}</p>

            <div className="space-y-5">
              <div>
                <Stage w={1500} h={600}><FlyerRecto /></Stage>
                <p className="text-center font-mono text-[0.65rem] uppercase tracking-widest text-neutral-500 mt-2">
                  {t.downloads.flyerRecto}
                </p>
              </div>
              <div>
                <Stage w={1500} h={600}><FlyerVerso /></Stage>
                <p className="text-center font-mono text-[0.65rem] uppercase tracking-widest text-neutral-500 mt-2">
                  {t.downloads.flyerVerso}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6" data-testid="flyer-download-buttons">
              <DownloadBtn
                onClick={() => run("flyerRecto", refs.flyerRecto.current, "45DetailingGVA-flyer-recto.png")}
                busy={busy === "flyerRecto" ? true : ""}
                label={`${t.downloads.download} · ${t.downloads.flyerRecto}`}
                downloading={t.downloads.downloading}
              />
              <DownloadBtn
                onClick={() => run("flyerVerso", refs.flyerVerso.current, "45DetailingGVA-flyer-verso.png")}
                busy={busy === "flyerVerso" ? true : ""}
                label={`${t.downloads.download} · ${t.downloads.flyerVerso}`}
                downloading={t.downloads.downloading}
              />
            </div>
            <p className="text-xs text-neutral-500 mt-5 leading-relaxed">{t.downloads.foldHint}</p>
          </motion.div>
        </div>
      </div>

      {/* Hidden full-size capture nodes */}
      <div style={{ position: "fixed", left: -99999, top: 0, pointerEvents: "none", zIndex: -1 }} aria-hidden>
        <BusinessCardRecto ref={refs.cardRecto} />
        <BusinessCardVerso ref={refs.cardVerso} />
        <FlyerRecto ref={refs.flyerRecto} />
        <FlyerVerso ref={refs.flyerVerso} />
      </div>
    </section>
  );
};
