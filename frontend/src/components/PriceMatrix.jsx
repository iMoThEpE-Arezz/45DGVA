import { Check, Minus } from "lucide-react";
import { useLang } from "../i18n";

// Generic luxury price-comparison matrix.
// tiers: [{id,name,price}], rows: [{fr,en,inc:[]}]
export const PriceMatrix = ({ tiers, rows, highlight }) => {
  const { t, lang } = useLang();
  const onBook = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0">
      <div className="min-w-[640px]">
        {/* header */}
        <div
          className="grid gap-3 items-stretch"
          style={{ gridTemplateColumns: `minmax(220px,1.4fr) repeat(${tiers.length}, 1fr)` }}
        >
          <div className="flex items-end pb-5">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-neutral-500">
              {lang === "fr" ? "Prestations" : "Services"}
            </span>
          </div>
          {tiers.map((tier, i) => (
            <div
              key={tier.id}
              data-testid={`tier-head-${tier.id}`}
              className={`rounded-t-2xl px-5 pt-6 pb-5 text-center border-x border-t ${
                highlight === i
                  ? "bg-[var(--c-gold)]/[0.08] border-[var(--c-gold)]/40"
                  : "bg-[var(--c-bg-3)] border-white/5"
              }`}
            >
              {highlight === i && (
                <span className="inline-block mb-2 text-[0.6rem] font-mono uppercase tracking-widest text-[var(--c-gold)]">
                  ★
                </span>
              )}
              <p className="font-display text-2xl text-white">{tier.name}</p>
              <p className="mt-2">
                <span className="text-[0.6rem] text-neutral-500 align-top mr-1">{t.pricing.from}</span>
                <span className="gold-text font-semibold text-2xl">{tier.price}</span>
                <span className="text-xs text-neutral-500 ml-1">{t.pricing.currency}</span>
              </p>
            </div>
          ))}
        </div>

        {/* rows */}
        <div>
          {rows.map((row, ri) => (
            <div
              key={ri}
              className="grid gap-3 items-center"
              style={{ gridTemplateColumns: `minmax(220px,1.4fr) repeat(${tiers.length}, 1fr)` }}
            >
              <div className="py-3.5 pr-4 text-sm text-neutral-300 border-b border-white/5">
                {row[lang]}
              </div>
              {tiers.map((tier, ti) => (
                <div
                  key={tier.id}
                  className={`py-3.5 flex justify-center border-b border-x ${
                    highlight === ti ? "bg-[var(--c-gold)]/[0.05] border-[var(--c-gold)]/20" : "border-white/5"
                  }`}
                >
                  {row.inc[ti] ? (
                    <Check size={17} className="text-[var(--c-gold)]" />
                  ) : (
                    <Minus size={15} className="text-neutral-700" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* footer cta */}
        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: `minmax(220px,1.4fr) repeat(${tiers.length}, 1fr)` }}
        >
          <div />
          {tiers.map((tier, ti) => (
            <div
              key={tier.id}
              className={`px-3 pt-5 pb-6 rounded-b-2xl border-x border-b ${
                highlight === ti ? "bg-[var(--c-gold)]/[0.08] border-[var(--c-gold)]/40" : "bg-[var(--c-bg-3)] border-white/5"
              }`}
            >
              <button
                data-testid={`tier-book-${tier.id}`}
                onClick={onBook}
                className={`w-full text-xs font-semibold uppercase tracking-wider py-2.5 rounded-full transition-colors ${
                  highlight === ti
                    ? "bg-[var(--c-gold)] text-black hover:bg-[var(--c-gold-soft)]"
                    : "gold-border text-[var(--c-gold)] hover:bg-white/5"
                }`}
              >
                {t.pricing.book}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
