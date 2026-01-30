import React, { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "../Profil.module.css";

// Komponen Img dengan handling error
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
  const isInView = useInView(scrollRef, { once: true, margin: "-100px" });
  
  const images = Array.isArray(stripImages) ? stripImages.slice(0, 3) : [];

  // Logic Auto-scroll untuk Mobile (980px kebawah)
  useEffect(() => {
    const container = scrollRef.current;
    if (!container || images.length <= 1) return;

    let scrollInterval = setInterval(() => {
      if (window.innerWidth <= 980) {
        const { scrollLeft, offsetWidth, scrollWidth } = container;
        
        if (scrollLeft + offsetWidth >= scrollWidth - 10) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: offsetWidth, behavior: "smooth" });
        }
      }
    }, 3000);

    return () => clearInterval(scrollInterval);
  }, [images.length]);

  if (images.length === 0) return null;

  // Varians Animasi Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Foto muncul berurutan
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 40, 
      rotate: -2 // Sedikit miring saat mulai
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotate: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.21, 1.11, 0.81, 0.99] // Efek spring halus
      } 
    },
  };

  return (
    <motion.section 
      ref={scrollRef} 
      className={styles.profilPhotoStrip} 
      aria-label="Galeri singkat"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {images.map((src, idx) => (
        <motion.div 
          key={idx} 
          className={styles.profilPhotoCard}
          variants={cardVariants}
          whileHover={{ 
            scale: 1.02, 
            y: -10,
            transition: { duration: 0.3 } 
          }}
        >
          <div className={styles.profilPhotoInner}> {/* Pembungkus ekstra jika ingin zoom effect */}
            <Img 
              src={src} 
              alt={`Foto ${idx + 1}`} 
              className={styles.profilPhotoImg} 
            />
          </div>
          
          {/* Efek Overlay kilatan cahaya saat hover (Glassmorphism) */}
          <motion.div 
            className={styles.photoOverlay}
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            style={{
              position: "absolute",
              top: 0, left: 0, right: 0, bottom: 0,
              background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%)",
              pointerEvents: "none"
            }}
          />
        </motion.div>
      ))}
    </motion.section>
  );
}