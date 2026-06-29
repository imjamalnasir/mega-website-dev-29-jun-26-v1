import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import megaAiBgAsset from "@/assets/mega-ai-bg.png.asset.json";
import { useI18n } from "@/lib/i18n";

export function AIHook() {
  const { t } = useI18n();
  return (
    <section className="relative bg-ink text-ivory py-28 lg:py-36 overflow-hidden">
      <img
        src={megaAiBgAsset.url}
        alt="MEGA AI background"
        loading="lazy"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover opacity-25 animate-ken-burns translate-y-[100px]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/40" />
      <div className="pointer-events-none absolute inset-0 bg-grid-emerald opacity-20 animate-grid-move" />
      <div className="pointer-events-none absolute -top-32 -left-20 h-[420px] w-[420px] rounded-full bg-gold/10 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-[460px] w-[460px] rounded-full bg-emerald-mid/20 blur-3xl animate-float-slower" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-4xl px-6 text-center"
      >
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/85 mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
          {t("ai.badge")}
        </div>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance">
          {t("ai.title.1")} <span className="italic text-gold text-[#2463eb]">{t("ai.title.highlight")}</span> {t("ai.title.2")}
        </h2>
        <p className="mt-7 text-lg text-ivory/70 leading-relaxed max-w-2xl mx-auto">
          {t("ai.body")}
        </p>
        <a
          href="#contact"
          className="group relative mt-10 inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm font-medium text-ink shadow-[0_0_0_1px_rgba(124,127,127,0.4),0_20px_40px_-20px_rgba(124,127,127,0.35)] hover:shadow-[0_30px_60px_-20px_rgba(124,127,127,0.3)] transition-all"
          style={{ background: "linear-gradient(135deg,#9a9d9d 0%,#7C7F7F 50%,#6a6d6d 100%)" }}
        >
          <span className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.45)_50%,transparent_70%)] bg-[length:200%_100%] bg-[position:200%_0] transition-[background-position] duration-1000 ease-out group-hover:bg-[position:-200%_0]" />
          <span className="relative">{t("ai.cta")}</span>
          <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
        </a>
        <p className="mt-6 text-xs text-ivory/50 uppercase tracking-wider">
          {t("ai.note")}
        </p>
      </motion.div>
    </section>
  );
}
