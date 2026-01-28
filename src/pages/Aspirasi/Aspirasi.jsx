// src/pages/Aspirasi.jsx
import React, { useEffect, useMemo, useState } from "react";
import styles from "./Aspirasi.module.css";
import HeroWave from "../../components/Reuseable/HeroWave/HeroWave";

export default function Aspirasi() {
  // =============================
  // MOCK DATA
  // =============================
  const aspirasiList = useMemo(
    () => [
      "Perbaikan jembatan penghubung antar dusun",
      "Perbaikan Jalan di Tapanuli Utara sedang dikawal",
      "Permohonan Bantuan Hukum",
      "Permintaan Lampu Jalan di Desa X untuk keamanan malam",
      "Aduan pelayanan administrasi kependudukan yang lambat",
      "Perbaikan drainase untuk cegah banjir musiman",
      "Kebutuhan ambulans desa untuk akses kesehatan",
    ],
    []
  );

  const categories = useMemo(
    () => [
      { key: "infrastruktur", label: "Infrastruktur" },
      { key: "hukum", label: "Bantuan Hukum" },
      { key: "kesehatan", label: "Kesehatan" },
      { key: "pendidikan", label: "Pendidikan" },
      { key: "pelayanan", label: "Pelayanan Publik" },
      { key: "keamanan", label: "Keamanan" },
    ],
    []
  );

  // =============================
  // TICKER (DESIGN FIX)
  // - tampil 2 bullet (current + next)
  // - animasi halus per 3 detik
  // =============================
  const [currentIdx, setCurrentIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState(null);

  const nextIdx = useMemo(
    () => (currentIdx + 1) % aspirasiList.length,
    [currentIdx, aspirasiList.length]
  );

  useEffect(() => {
    const id = setInterval(() => {
      setPrevIdx(currentIdx);
      setCurrentIdx((p) => (p + 1) % aspirasiList.length);
    }, 3000);

    return () => clearInterval(id);
  }, [currentIdx, aspirasiList.length]);

  useEffect(() => {
    if (prevIdx === null) return;
    const t = setTimeout(() => setPrevIdx(null), 650);
    return () => clearTimeout(t);
  }, [prevIdx]);

  // =============================
  // FAQ
  // =============================
  const [faqOpen, setFaqOpen] = useState(0);

  // =============================
  // FORM
  // =============================
  const [form, setForm] = useState({
    contact: "",
    nama: "",
    asalKota: "",
    kategori: "infrastruktur",
    judul: "",
    isi: "",
    file: null,
    agree: true,
  });

  const onChange = (e) => {
    const { name, value, files, type, checked } = e.target;
    setForm((p) => ({
      ...p,
      [name]: type === "checkbox" ? checked : files ? files[0] : value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    alert("Aspirasi terkirim (mock). Sambungkan ke API backend kamu.");
  };

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        {/* SVG Background */}
        <HeroWave height="560px" rotate={180} top={-40} opacity={0.85} />

        <div className={styles.heroInner}>
          {/* Badge */}
          <div className={styles.heroBadge} aria-hidden="true">
            Aspirasi & Pengaduan
          </div>

          {/* Judul */}
          <h1 className={styles.heroTitle}>
            Suarakan <span>ASPIRASI</span> mu
          </h1>

          {/* =========================================================
              HERO MAIN CONTENT (FIXED TO DESIGN)
              - LEFT: Aspirasi terkini capsule panjang + 2 bullet
              - RIGHT: Stats 3 kotak biru terpisah (bukan 1 grid divider)
             ========================================================= */}
          <div className={styles.heroMainContent}>
            {/* ========== TICKER (LEFT) ========== */}
            <div className={styles.tickerContainer}>
              <div className={styles.latestBox}>
                <div className={styles.latestHeader}>
                  <div className={styles.latestPill}>ASPIRASI terkini</div>
                </div>

                {/* Capsule content: 2 rows bullet (current + next) */}
                <div className={styles.latestContent}>
                  <div className={styles.tickerWrapper}>
                    <div className={styles.tickerTrack}>
                      {/* Exit item (optional) - menjaga transisi halus */}
                      {prevIdx !== null && (
                        <div
                          key={`prev-${prevIdx}`}
                          className={`${styles.tickerItem} ${styles.tickerExit}`}
                        >
                          <span className={styles.bullet}>•</span>
                          <span className={styles.latestText}>
                            {aspirasiList[prevIdx]}
                          </span>
                        </div>
                      )}

                      {/* Current row */}
                      <div
                        key={`cur-${currentIdx}`}
                        className={`${styles.tickerItem} ${styles.tickerEnter}`}
                      >
                        <span className={styles.bullet}>•</span>
                        <span className={styles.latestText}>
                          {aspirasiList[currentIdx]}
                        </span>
                      </div>

                      {/* Second row (next) - sesuai design 2 bullet */}
                      <div
                        key={`next-${nextIdx}`}
                        className={`${styles.tickerItem} ${styles.tickerEnter}`}
                      >
                        <span className={styles.bullet}>•</span>
                        <span className={styles.latestText}>
                          {aspirasiList[nextIdx]}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ========== STATS (RIGHT) ========== */}
            <div className={styles.statsContainer}>
              {/* Ini dibuat jadi 3 CARD TERPISAH (match design) */}
              <div className={styles.statsGrid}>
                <div className={styles.statItem}>
                  <div className={styles.statTitle}>TOTAL ASPIRASI</div>
                  <div className={styles.statNumber}>1200</div>
                  <div className={styles.statSubtitle}>Masuk & terverifikasi</div>
                </div>

                <div className={styles.statItem}>
                  <div className={styles.statTitle}>KABUPATEN/KOTA</div>
                  <div className={styles.statNumber}>10</div>
                  <div className={styles.statSubtitle}>Sumber dapil & laporan</div>
                </div>

                <div className={styles.statItem}>
                  <div className={styles.statTitle}>ASPIRASI DIPROSES</div>
                  <div className={styles.statNumber}>1090</div>
                  <div className={styles.statSubtitle}>Ditindak sesuai kewenangan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================
          MAIN CONTENT (SAMA SEBELUMNYA)
         ============================ */}
      <main className={styles.main}>
        <div className={styles.container}>
          {/* TOP GRID: Guide + Category */}
          <section className={styles.topGrid}>
            <div className={styles.guideCard}>
              <div className={styles.sectionHead}>
                <div className={styles.headBars} aria-hidden="true">
                  <span className={styles.barBlue} />
                  <span className={styles.barYellow} />
                  <span className={styles.barGray} />
                </div>
                <h2 className={styles.sectionTitle}>Panduan Pengajuan</h2>
              </div>

              <div className={styles.steps}>
                {[
                  {
                    t: "Isi data & kategori",
                    d: "Lengkapi kontak, asal kota, dan pilih kategori agar cepat dipetakan.",
                  },
                  {
                    t: "Jelaskan inti masalah",
                    d: "Tulis kronologi singkat + lokasi + dampak. Lampirkan bukti jika ada.",
                  },
                  {
                    t: "Verifikasi & tindak lanjut",
                    d: "Tim melakukan verifikasi. Jika valid, masuk antrian tindak lanjut.",
                  },
                ].map((s, i) => (
                  <div key={s.t} className={styles.stepItem}>
                    <div className={styles.stepNo}>{i + 1}</div>
                    <div className={styles.stepBody}>
                      <div className={styles.stepTitle}>{s.t}</div>
                      <div className={styles.stepDesc}>{s.d}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.noticeRow}>
                <div className={styles.noticeIcon} aria-hidden="true">
                  !
                </div>
                <div className={styles.noticeText}>
                  Gunakan bahasa sopan dan jelas. Hindari data sensitif yang tidak perlu.
                </div>
              </div>
            </div>

            <div className={styles.sideCard}>
              <div className={styles.sectionHead}>
                <div className={styles.headBars} aria-hidden="true">
                  <span className={styles.barBlue} />
                  <span className={styles.barYellow} />
                  <span className={styles.barGray} />
                </div>
                <h2 className={styles.sectionTitle}>Kategori Populer</h2>
              </div>

              <div className={styles.chips}>
                {categories.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    className={`${styles.chip} ${
                      form.kategori === c.key ? styles.chipActive : ""
                    }`}
                    onClick={() => setForm((p) => ({ ...p, kategori: c.key }))}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className={styles.sideInfo}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Jam Layanan</span>
                  <span className={styles.infoValue}>Senin–Jumat, 09:00–17:00</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Prioritas</span>
                  <span className={styles.infoValue}>Dapil Sumut III</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Status</span>
                  <span className={styles.infoValue}>Verifikasi → Proses → Selesai</span>
                </div>
              </div>
            </div>
          </section>

          {/* FORM */}
          <section className={styles.contactBlock}>
            <div className={styles.contactHead}>
              <div className={styles.headBars} aria-hidden="true">
                <span className={styles.barBlue} />
                <span className={styles.barYellow} />
                <span className={styles.barGray} />
              </div>

              <div>
                <h2 className={styles.contactTitle}>HUBUNGI KAMI</h2>
                <p className={styles.contactSub}>Salurkan aspirasi Anda hari ini.</p>
              </div>
            </div>

            <form className={styles.form} onSubmit={onSubmit}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>
                    Email / No HP <span className={styles.required}>*</span>
                  </label>
                  <input
                    name="contact"
                    value={form.contact}
                    onChange={onChange}
                    placeholder="ketikkan Email atau No HP"
                    type="text"
                    className={styles.formInput}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>
                    Nama <span className={styles.required}>*</span>
                  </label>
                  <input
                    name="nama"
                    value={form.nama}
                    onChange={onChange}
                    placeholder="Nama"
                    type="text"
                    className={styles.formInput}
                    required
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Asal Kota</label>
                  <input
                    name="asalKota"
                    value={form.asalKota}
                    onChange={onChange}
                    placeholder="Contoh: Tapanuli Utara"
                    type="text"
                    className={styles.formInput}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>
                    Kategori <span className={styles.required}>*</span>
                  </label>
                  <select
                    name="kategori"
                    value={form.kategori}
                    onChange={onChange}
                    className={styles.formSelect}
                    required
                  >
                    {categories.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>
                    Judul <span className={styles.required}>*</span>
                  </label>
                  <input
                    name="judul"
                    value={form.judul}
                    onChange={onChange}
                    placeholder="Ringkasan aspirasi (singkat & jelas)"
                    type="text"
                    className={styles.formInput}
                    required
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroupFull}>
                  <label className={styles.formLabel}>
                    Isi Aspirasi <span className={styles.required}>*</span>
                  </label>
                  <textarea
                    name="isi"
                    value={form.isi}
                    onChange={onChange}
                    placeholder="Sampaikan aspirasi anda (lokasi, kronologi, dampak, harapan)"
                    rows={6}
                    className={styles.formTextarea}
                    required
                  />
                  <div className={styles.charCounter}>{form.isi.length}/1200 karakter</div>
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Unggahan Pendukung</label>
                  <div className={styles.fileUpload}>
                    <input
                      type="file"
                      name="file"
                      onChange={onChange}
                      className={styles.fileInput}
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    />
                    <div className={styles.fileLabel}>
                      {form.file ? form.file.name : "Unggah dokumen / foto pendukung (opsional)"}
                    </div>
                  </div>
                  <div className={styles.fileHint}>Format: PDF, DOC, JPG, PNG (max 5MB)</div>
                </div>

                <div className={styles.formGroup}>
                  <div className={styles.agreementBox}>
                    <label className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        name="agree"
                        checked={form.agree}
                        onChange={onChange}
                        className={styles.checkboxInput}
                      />
                      <span className={styles.checkboxText}>
                        Saya setuju data digunakan untuk tindak lanjut sesuai ketentuan yang berlaku.
                      </span>
                    </label>

                    <div className={styles.noteBox}>
                      <div className={styles.noteIcon}>ℹ️</div>
                      <div className={styles.noteText}>
                        Hindari data sensitif seperti NIK/nomor rekening. Cantumkan lokasi & bukti seperlunya.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.submitSection}>
                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={!form.agree || !form.contact || !form.nama || !form.judul || !form.isi}
                >
                  Kirim Aspirasi
                </button>
                <p className={styles.formFooterNote}>
                  Dengan mengirim, Anda menyetujui proses verifikasi dan pemetaan kategori.
                </p>
              </div>
            </form>
          </section>

          {/* FAQ */}
          <section className={styles.faqSection}>
            <h2 className={styles.faqTitle}>FAQ - Informasi Aspirasi</h2>

            <div className={styles.faqGrid}>
              {[
                {
                  q: "Siapa yang akan membaca Aspirasi?",
                  a: "Aspirasi akan diterima oleh tim admin dan diteruskan untuk peninjauan serta pemetaan kategori.",
                },
                {
                  q: "Apakah Aspirasi akan ditindak lanjuti?",
                  a: "Aspirasi akan dipilah dan ditindaklanjuti sesuai urgensi serta kewenangan.",
                },
                {
                  q: "Siapa yang boleh memberikan Aspirasi?",
                  a: "Seluruh masyarakat dapat mengirim aspirasi selama sesuai etika dan data benar.",
                },
                {
                  q: "Apakah warga selain Sumatera Utara, Dapil 3 boleh memberikan Aspirasi?",
                  a: "Boleh, namun prioritas tindak lanjut mengikuti mandat dan kebutuhan wilayah.",
                },
                {
                  q: "Apakah dapat memberi saran kepada Bapak Hinca?",
                  a: "Bisa. Saran/masukan akan dicatat dan dijadikan pertimbangan.",
                },
              ].map((item, idx) => (
                <div key={idx} className={styles.faqItem}>
                  <button
                    className={styles.faqQuestion}
                    onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                    aria-expanded={faqOpen === idx}
                    type="button"
                  >
                    <span>{item.q}</span>
                    <span className={styles.faqIcon}>{faqOpen === idx ? "−" : "+"}</span>
                  </button>

                  {faqOpen === idx && (
                    <div className={styles.faqAnswer}>
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
