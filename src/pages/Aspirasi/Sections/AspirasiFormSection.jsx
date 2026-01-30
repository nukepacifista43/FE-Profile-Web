import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "../Aspirasi.module.css";

export default function AspirasiFormSection() {
  const mitraKerjaOptions = useMemo(
    () => [
      { key: "polri", label: "Polri" },
      { key: "kejaksaan", label: "Kejaksaan" },
      { key: "pengadilan", label: "Pengadilan" },
      { key: "kpk", label: "KPK" },
      { key: "ppatk", label: "PPATK" },
      { key: "ky", label: "KY" },
      { key: "mk", label: "MK" },
    ],
    []
  );

  const [form, setForm] = useState({
    phone: "",
    nama_lengkap: "",
    alamat: "",
    desa_kelurahan: "",
    kecamatan: "",
    kabupaten_kota: "",
    provinsi: "",
    mitra_kerja: "polri",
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
    alert("Aspirasi berhasil disiapkan untuk dikirim. (Demo)");
  };

  const canSubmit =
    form.agree &&
    form.phone &&
    form.nama_lengkap &&
    form.alamat &&
    form.desa_kelurahan &&
    form.kecamatan &&
    form.kabupaten_kota &&
    form.provinsi &&
    form.mitra_kerja &&
    form.judul &&
    form.isi;

  // Varians untuk stagger children pada form row
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: "easeOut" } 
    }
  };

  return (
    <section className={styles.AspirasiFormSection}>
      {/* Header dengan animasi garis meluncur */}
      <div className={styles.AspirasiFormHead}>
        <div className={styles.AspirasiHeadBars} aria-hidden="true">
          <motion.span 
            className={styles.AspirasiBarBlue} 
            initial={{ width: 0 }} whileInView={{ width: "100%" }} transition={{ duration: 1 }}
          />
          <motion.span 
            className={styles.AspirasiBarYellow} 
            initial={{ width: 0 }} whileInView={{ width: "100%" }} transition={{ duration: 1, delay: 0.2 }}
          />
          <motion.span 
            className={styles.AspirasiBarGray} 
            initial={{ width: 0 }} whileInView={{ width: "100%" }} transition={{ duration: 1, delay: 0.4 }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className={styles.AspirasiFormTitle}>HUBUNGI KAMI</h2>
          <p className={styles.AspirasiFormSub}>Salurkan aspirasi Anda hari ini.</p>
        </motion.div>
      </div>

      <motion.form 
        className={styles.AspirasiForm} 
        onSubmit={onSubmit}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {/* Identitas Row */}
        <motion.div className={styles.AspirasiFormRow} variants={rowVariants}>
          <div className={styles.AspirasiFormGroup}>
            <label className={styles.AspirasiFormLabel}>
              Nomor Telepon <span className={styles.AspirasiRequired}>*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              name="phone"
              value={form.phone}
              onChange={onChange}
              placeholder="Contoh: 08xxxxxxxxxx"
              type="tel"
              className={styles.AspirasiFormInput}
              required
            />
          </div>
          <div className={styles.AspirasiFormGroup}>
            <label className={styles.AspirasiFormLabel}>
              Nama Lengkap (sesuai KTP) <span className={styles.AspirasiRequired}>*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              name="nama_lengkap"
              value={form.nama_lengkap}
              onChange={onChange}
              placeholder="Nama lengkap sesuai KTP"
              type="text"
              className={styles.AspirasiFormInput}
              required
            />
          </div>
        </motion.div>

        {/* Alamat Row */}
        <motion.div className={styles.AspirasiFormRow} variants={rowVariants}>
          <div className={styles.AspirasiFormGroupFull}>
            <label className={styles.AspirasiFormLabel}>
              Alamat <span className={styles.AspirasiRequired}>*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.005 }}
              name="alamat"
              value={form.alamat}
              onChange={onChange}
              placeholder="Nama jalan / dusun / nomor rumah / patokan"
              type="text"
              className={styles.AspirasiFormInput}
              required
            />
          </div>
        </motion.div>

        {/* Region Row */}
        <motion.div className={styles.AspirasiFormRow} variants={rowVariants}>
          <div className={styles.AspirasiFormGroup}>
            <label className={styles.AspirasiFormLabel}>
              Desa/Kelurahan/Nagori <span className={styles.AspirasiRequired}>*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              name="desa_kelurahan"
              value={form.desa_kelurahan}
              onChange={onChange}
              placeholder="Contoh: Nagori X"
              type="text"
              className={styles.AspirasiFormInput}
              required
            />
          </div>
          <div className={styles.AspirasiFormGroup}>
            <label className={styles.AspirasiFormLabel}>
              Kecamatan <span className={styles.AspirasiRequired}>*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              name="kecamatan"
              value={form.kecamatan}
              onChange={onChange}
              placeholder="Contoh: Kisaran Timur"
              type="text"
              className={styles.AspirasiFormInput}
              required
            />
          </div>
        </motion.div>

        {/* City/Prov Row */}
        <motion.div className={styles.AspirasiFormRow} variants={rowVariants}>
          <div className={styles.AspirasiFormGroup}>
            <label className={styles.AspirasiFormLabel}>
              Kabupaten/Kota <span className={styles.AspirasiRequired}>*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              name="kabupaten_kota"
              value={form.kabupaten_kota}
              onChange={onChange}
              placeholder="Contoh: Asahan"
              type="text"
              className={styles.AspirasiFormInput}
              required
            />
          </div>
          <div className={styles.AspirasiFormGroup}>
            <label className={styles.AspirasiFormLabel}>
              Provinsi <span className={styles.AspirasiRequired}>*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              name="provinsi"
              value={form.provinsi}
              onChange={onChange}
              placeholder="Contoh: Sumatera Utara"
              type="text"
              className={styles.AspirasiFormInput}
              required
            />
          </div>
        </motion.div>

        {/* Mitra & Judul Row */}
        <motion.div className={styles.AspirasiFormRow} variants={rowVariants}>
          <div className={styles.AspirasiFormGroup}>
            <label className={styles.AspirasiFormLabel}>
              Kategori Mitra Kerja <span className={styles.AspirasiRequired}>*</span>
            </label>
            <select
              name="mitra_kerja"
              value={form.mitra_kerja}
              onChange={onChange}
              className={styles.AspirasiFormSelect}
              required
            >
              {mitraKerjaOptions.map((c) => (
                <option key={c.key} value={c.key}>{c.label}</option>
              ))}
            </select>
          </div>
          <div className={styles.AspirasiFormGroup}>
            <label className={styles.AspirasiFormLabel}>
              Judul <span className={styles.AspirasiRequired}>*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              name="judul"
              value={form.judul}
              onChange={onChange}
              placeholder="Ringkasan aspirasi (singkat & jelas)"
              type="text"
              className={styles.AspirasiFormInput}
              required
            />
          </div>
        </motion.div>

        {/* Isi Aspirasi */}
        <motion.div className={styles.AspirasiFormRow} variants={rowVariants}>
          <div className={styles.AspirasiFormGroupFull}>
            <label className={styles.AspirasiFormLabel}>
              Isi Aspirasi <span className={styles.AspirasiRequired}>*</span>
            </label>
            <motion.textarea
              whileFocus={{ scale: 1.005 }}
              name="isi"
              value={form.isi}
              onChange={onChange}
              placeholder="Sampaikan aspirasi anda (lokasi, kronologi, dampak, harapan)"
              rows={6}
              className={styles.AspirasiFormTextarea}
              required
              maxLength={1200}
            />
            <div className={styles.AspirasiCharCounter}>
               <motion.span animate={{ color: form.isi.length > 1100 ? "#e74c3c" : "#666" }}>
                 {form.isi.length}
               </motion.span>/1200 karakter
            </div>
          </div>
        </motion.div>

        {/* File & Agreement */}
        <motion.div className={styles.AspirasiFormRow} variants={rowVariants}>
          <div className={styles.AspirasiFormGroup}>
            <label className={styles.AspirasiFormLabel}>Unggahan Pendukung</label>
            <motion.div 
              className={styles.AspirasiFileUpload}
              whileHover={{ borderColor: "#5078B1", backgroundColor: "#f0f7ff" }}
            >
              <input
                type="file"
                name="file"
                onChange={onChange}
                className={styles.AspirasiFileInput}
              />
              <div className={styles.AspirasiFileLabel}>
                {form.file ? form.file.name : "Unggah dokumen / foto pendukung (opsional)"}
              </div>
            </motion.div>
          </div>

          <div className={styles.AspirasiFormGroup}>
            <motion.div className={styles.AspirasiAgreementBox} whileTap={{ x: 5 }}>
              <label className={styles.AspirasiCheckboxLabel}>
                <input
                  type="checkbox"
                  name="agree"
                  checked={form.agree}
                  onChange={onChange}
                  className={styles.AspirasiCheckboxInput}
                />
                <span className={styles.AspirasiCheckboxText}>
                  Saya setuju data digunakan untuk tindak lanjut sesuai ketentuan yang berlaku.
                </span>
              </label>
            </motion.div>
          </div>
        </motion.div>

        {/* Submit Section */}
        <motion.div className={styles.AspirasiSubmitSection} variants={rowVariants}>
          <motion.button 
            type="submit" 
            className={styles.AspirasiSubmitButton} 
            disabled={!canSubmit}
            whileHover={canSubmit ? { scale: 1.02, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" } : {}}
            whileTap={canSubmit ? { scale: 0.98 } : {}}
            animate={canSubmit ? { backgroundColor: "#5078B1", opacity: 1 } : { backgroundColor: "#ccc", opacity: 0.7 }}
          >
            Kirim Aspirasi
          </motion.button>
          <p className={styles.AspirasiFormFooterNote}>
            Dengan mengirim, Anda menyetujui proses verifikasi dan tindak lanjut sesuai ketentuan yang berlaku.
          </p>
        </motion.div>
      </motion.form>
    </section>
  );
}