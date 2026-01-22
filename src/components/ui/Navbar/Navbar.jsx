import React from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const menuItems = [
    { label: "Beranda", path: "/" },
    { label: "Profil", path: "/profil" },
    { label: "Kegiatan DPR", path: "/kegiatanDPR" },
    { label: "Dapil", path: "/#dapil" },
    { label: "Publikasi", path: "/publikasi" },
    { label: "Aspirasi", path: "/aspirasi" },
  ];

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.brand}>
        HINCA PANDJAITAN XIII
      </Link>

      <div className={styles.menu}>
        {menuItems.map((item, index) => (
          <Link key={index} to={item.path} className={styles.link}>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
