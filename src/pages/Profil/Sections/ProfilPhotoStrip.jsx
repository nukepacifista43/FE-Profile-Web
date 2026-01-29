import React, { useEffect, useRef } from "react";
import styles from "../Profil.module.css";

// Komponen Img tetap sama
const Img = ({ src, alt, className }) => (
  <img
    src={src}
    alt={alt}
    className={className}
    loading="lazy"
    onError={(e) => {
      e.currentTarget.onerror = null;
      e.currentTarget.src = "https://via.placeholder.com/600x400?text=Image";
    }}
  />
);

export default function ProfilPhotoStrip({ stripImages = [] }) {
  const scrollRef = useRef(null);
  const images = Array.isArray(stripImages) ? stripImages.slice(0, 3) : [];

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || images.length <= 1) return;

    let scrollInterval = setInterval(() => {
      // Cek apakah layar sedang di mode mobile (max-width 980px)
      if (window.innerWidth <= 980) {
        const { scrollLeft, offsetWidth, scrollWidth } = container;
        
        // Jika sudah di ujung, balik ke awal, jika belum geser ke kanan
        if (scrollLeft + offsetWidth >= scrollWidth - 10) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: offsetWidth, behavior: "smooth" });
        }
      }
    }, 3000); // Ganti gambar setiap 3 detik

    return () => clearInterval(scrollInterval);
  }, [images.length]);

  if (images.length === 0) return null;

  return (
    <section 
      ref={scrollRef} 
      className={styles.profilPhotoStrip} 
      aria-label="Galeri singkat"
    >
      {images.map((src, idx) => (
        <div key={idx} className={styles.profilPhotoCard}>
          <Img src={src} alt={`Foto ${idx + 1}`} className={styles.profilPhotoImg} />
        </div>
      ))}
    </section>
  );
}