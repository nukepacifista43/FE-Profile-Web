// src/components/Reuseable/AppHero/AppHero.jsx
import React from "react";
import { motion } from "framer-motion";

/**
 * AppHero
 * variant:
 *  - "home": untuk Home + Profil (foto + wave bawah)
 *  - "page": untuk halaman lain (canopy wave atas seperti Kegiatan)
 */
export default function AppHero({
  variant = "page",

  // classes dari css module halaman (wajib kamu supply biar ga merusak style)
  heroClass = "",
  innerClass = "",
  waveClass = "",        // untuk variant "page" (HeroWave)
  bottomWaveClass = "",  // untuk variant "home" (svg wave bawah / wrapper)

  // wave component (untuk variant page)
  HeroWaveComp = null,
  waveProps = {},

  // konten
  badge,
  title,
  subtitle,
  actions,

  // khusus home/profil
  leftMedia, // foto/figure di kiri (optional)
}) {
  if (variant === "home") {
    return (
      <header className={heroClass}>
        <div className={innerClass}>
          {/* kiri: foto (optional) */}
          {leftMedia ? <div>{leftMedia}</div> : null}

          {/* kanan: teks */}
          <div>
            {badge ? <div>{badge}</div> : null}
            {title ? <div>{title}</div> : null}
            {subtitle ? <div>{subtitle}</div> : null}
            {actions ? <div>{actions}</div> : null}
          </div>
        </div>

        {/* wave bawah pakai style lama home/profil */}
        {!!bottomWaveClass && <div className={bottomWaveClass} aria-hidden="true" />}
      </header>
    );
  }

  // variant === "page" (Kegiatan style)
  return (
    <header className={heroClass}>
      {HeroWaveComp ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: waveProps.opacity ?? 0.85 }}
          transition={{ duration: 1.1 }}
        >
          <HeroWaveComp className={waveClass} {...waveProps} />
        </motion.div>
      ) : null}

      <div className={innerClass}>
        {badge ? <div>{badge}</div> : null}
        {title ? <div>{title}</div> : null}
        {subtitle ? <div>{subtitle}</div> : null}
        {actions ? <div>{actions}</div> : null}
      </div>
    </header>
  );
}
