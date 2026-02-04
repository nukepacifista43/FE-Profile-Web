import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = useMemo(
    () => [
      { label: "Beranda", path: "/" },
      { label: "Profil", path: "/profil" },
      { label: "Kegiatan DPR", path: "/kegiatanDPR" },
      { label: "Pemilu", path: "/dapil" },
      { label: "Publikasi", path: "/publikasi" },
      { label: "Aspirasi", path: "/aspirasi" },
    ],
    []
  );

  // lock scroll saat mobile menu dibuka
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // close saat pindah route
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // esc to close
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (path) => {
    // active untuk hash section
    if (path.includes("/#")) return location.pathname === "/" && location.hash === "#dapil";
    return location.pathname === path;
  };

  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label="Primary">
        <div className={styles.left}>
          <Link to="/" className={styles.brand} aria-label="Hinca Pandjaitan XIII">
            <span className={styles.brandText}>HINCA PANDJAITAN XIII</span>
            <span className={styles.brandGlow} aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className={styles.menu} role="menubar">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`${styles.link} ${isActive(item.path) ? styles.active : ""}`}
              role="menuitem"
            >
              <span className={styles.linkText}>{item.label}</span>
              <span className={styles.underline} aria-hidden="true" />
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className={styles.burger}
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className={`${styles.burgerLine} ${isOpen ? styles.lineTopOpen : ""}`} />
          <span className={`${styles.burgerLine} ${isOpen ? styles.lineMidOpen : ""}`} />
          <span className={`${styles.burgerLine} ${isOpen ? styles.lineBotOpen : ""}`} />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ""}`} onClick={() => setIsOpen(false)} />

      <aside
        id="mobile-menu"
        className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ""}`}
        aria-hidden={!isOpen}
      >
        <div className={styles.drawerHeader}>
          <div className={styles.drawerTitle}>Menu</div>
          <button type="button" className={styles.drawerClose} onClick={() => setIsOpen(false)} aria-label="Tutup">
            ✕
          </button>
        </div>

        <div className={styles.drawerMenu}>
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`${styles.drawerLink} ${isActive(item.path) ? styles.drawerActive : ""}`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
              <span className={styles.drawerChevron} aria-hidden="true">›</span>
            </Link>
          ))}
        </div>

        <div className={styles.drawerFooter}>
          <div className={styles.drawerHint}>
            Komisi III • Aspirasi • Publikasi
          </div>
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
