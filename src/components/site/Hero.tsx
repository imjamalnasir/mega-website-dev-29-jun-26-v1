import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Calendar, Compass } from "lucide-react";
import heroAsset from "@/assets/hero-bg-mountain.png.asset.json";
import heroArAsset from "@/assets/hero-bg-mountain-ar.png.asset.json";
const heroImg = heroAsset.url;
const heroArImg = heroArAsset.url;
import { useI18n } from "@/lib/i18n";

export function Hero() {
  const { t, lang } = useI18n();
  const isAr = lang === "ar";
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "25%"]);
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-40%"]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "15%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-emerald-deep text-ivory grain">
      <motion.div style={{ y: imgY }} className="absolute inset-0 will-change-transform">
        <img
          src={isAr ? heroArImg : heroImg}
          alt="Modern architectural form representing strategic clarity"
          width={1600}
          height={1200}
          className="h-full w-full object-cover opacity-80 scale-90 animate-ken-burns"
          style={{ objectPosition: isAr ? "left center" : "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink/40 via-emerald-deep/30 to-ink/60" />
      </motion.div>

      {/* Drifting clouds */}
      <Clouds />


      {/* Animated grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-grid-emerald opacity-40 animate-grid-move [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      {/* Floating background shapes */}
      <motion.div
        style={{ y: blobY }}
        className="pointer-events-none absolute -top-32 -right-24 h-[480px] w-[480px] rounded-full bg-gold/15 blur-3xl animate-float-slow"
      />
      <motion.div
        style={{ y: blob2Y }}
        className="pointer-events-none absolute top-1/3 -left-32 h-[420px] w-[420px] rounded-full bg-emerald-mid/30 blur-3xl animate-float-slower"
      />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full bg-gold/5 blur-2xl animate-drift" />

      {/* Slow rotating rings */}
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[600px] w-[600px] rounded-full border border-gold/10 animate-spin-slow" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[480px] w-[480px] rounded-full border border-ivory/5 animate-spin-slow" style={{ animationDuration: "60s", animationDirection: "reverse" }} />


      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto max-w-7xl px-6 pt-44 pb-24 lg:pt-52 lg:pb-32"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/85 mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            {t("hero.badge")}
          </div>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.02] text-balance">
            {t("hero.title.1")}{" "}
            <span className="italic text-gold text-[#2463eb]">{t("hero.title.highlight")}</span>{" "}
            {t("hero.title.2")}
          </h1>

          <p className="mt-8 max-w-2xl text-base md:text-lg text-ivory/75 leading-relaxed">
            {t("hero.subtitle.1")} <span className="text-ivory">{t("hero.subtitle.exuae")}</span> {t("hero.subtitle.2")} <span className="text-ivory">{t("hero.subtitle.icxi")}</span> {t("hero.subtitle.3")} <span className="text-ivory">{t("hero.subtitle.kotler")}</span> {t("hero.subtitle.4")}
          </p>

          <div className="mt-10 pb-[50px] flex-wrap items-center gap-4 flex flex-row">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-gold px-7 py-4 text-sm font-medium text-ink shadow-gold hover:shadow-elegant transition-all"
            >
              <span className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.45)_50%,transparent_70%)] bg-[length:200%_100%] bg-[position:200%_0] transition-[background-position] duration-1000 ease-out group-hover:bg-[position:-200%_0]" />
              <Calendar className="relative h-4 w-4" />
              <span className="relative">{t("hero.cta.primary")}</span>
              <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
            </a>
            <a
              href="#capabilities"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm font-medium text-ink shadow-[0_0_0_1px_rgba(124,127,127,0.4),0_20px_40px_-20px_rgba(124,127,127,0.35)] hover:shadow-[0_30px_60px_-20px_rgba(124,127,127,0.3)] transition-all"
              style={{ background: "linear-gradient(135deg,#9a9d9d 0%,#7C7F7F 50%,#6a6d6d 100%)" }}
            >
              <span className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.45)_50%,transparent_70%)] bg-[length:200%_100%] bg-[position:200%_0] transition-[background-position] duration-1000 ease-out group-hover:bg-[position:-200%_0]" />
              <Compass className="relative h-4 w-4" />
              <span className="relative">{t("hero.cta.secondary")}</span>
              <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
            </a>
          </div>

        </motion.div>
      </motion.div>
    </section>
  );
}

function Cloud({ className, scale = 1 }: { className?: string; scale?: number }) {
  return (
    <svg viewBox="0 0 200 80" className={className} style={{ transform: `scale(${scale})` }} aria-hidden>
      <defs>
        <radialGradient id="cg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
          <stop offset="60%" stopColor="rgba(255,255,255,0.35)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="50" rx="55" ry="22" fill="url(#cg)" />
      <ellipse cx="110" cy="42" rx="45" ry="20" fill="url(#cg)" />
      <ellipse cx="150" cy="52" rx="38" ry="18" fill="url(#cg)" />
    </svg>
  );
}

function Clouds() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        initial={{ x: "-20%" }}
        animate={{ x: "120%" }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
        className="absolute top-[18%] w-[420px] opacity-25"
      >
        <Cloud className="w-full h-auto" />
      </motion.div>
      <motion.div
        initial={{ x: "-30%" }}
        animate={{ x: "130%" }}
        transition={{ duration: 95, repeat: Infinity, ease: "linear", delay: 12 }}
        className="absolute top-[34%] w-[300px] opacity-20"
      >
        <Cloud className="w-full h-auto" scale={0.9} />
      </motion.div>
      <motion.div
        initial={{ x: "110%" }}
        animate={{ x: "-30%" }}
        transition={{ duration: 110, repeat: Infinity, ease: "linear", delay: 5 }}
        className="absolute top-[8%] w-[260px] opacity-15"
      >
        <Cloud className="w-full h-auto" scale={0.8} />
      </motion.div>
      <motion.div
        initial={{ x: "-15%" }}
        animate={{ x: "115%" }}
        transition={{ duration: 130, repeat: Infinity, ease: "linear", delay: 25 }}
        className="absolute top-[55%] w-[360px] opacity-10"
      >
        <Cloud className="w-full h-auto" />
      </motion.div>
    </div>
  );
}


