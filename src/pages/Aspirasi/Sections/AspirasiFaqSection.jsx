// src/pages/AspirasiFaqSection.jsx
import React, { useState } from "react";
import styles from "../Aspirasi.module.css";

export default function AspirasiFaqSection() {
  const items = [
    {
      q: "Apakah aspirasi saya akan dibalas?",
      a: "Aspirasi akan diverifikasi. Jika diperlukan, tim akan menghubungi Anda melalui nomor telepon yang Anda isi.",
    },
    {
      q: "Berapa lama proses verifikasi?",
      a: "Estimasi 1–3 hari kerja tergantung kelengkapan informasi dan antrean yang masuk.",
    },
    {
      q: "Boleh unggah dokumen pendukung?",
      a: "Boleh. Unggah file opsional seperti foto, PDF, atau dokumen pendukung agar proses lebih cepat.",
    },
  ];

  return (
    <section className={styles.AspirasiFaqSection}>
      <div className={styles.AspirasiSectionHead}>
        <div className={styles.AspirasiHeadBars} aria-hidden="true">
          <span className={styles.AspirasiBarBlue} />
          <span className={styles.AspirasiBarYellow} />
          <span className={styles.AspirasiBarGray} />
        </div>
        <h2 className={styles.AspirasiSectionTitle}>FAQ</h2>
      </div>

      <div className={styles.AspirasiFaqGrid}>
        {items.map((it) => (
          <FaqItem key={it.q} q={it.q} a={it.a} />
        ))}
      </div>
    </section>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.AspirasiFaqItem} ${open ? styles.AspirasiFaqActive : ""}`}>
      <button
        type="button"
        className={styles.AspirasiFaqQuestion}
        onClick={() => setOpen((p) => !p)}
        aria-expanded={open}
      >
        <span>{q}</span>
        <span
          className={styles.AspirasiFaqIcon}
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          +
        </span>
      </button>

      {open && <div className={styles.AspirasiFaqAnswer}>{a}</div>}
    </div>
  );
}
