import React from 'react';
import "swiper/css";
import "swiper/css/effect-coverflow";
import { Routes, Route } from 'react-router-dom'; 
import Layout from './components/Layout';
import Home from './pages/Home/Home';
import Profil from './pages/Profil/Profil';
import Aspirasi from './pages/Aspirasi/Aspirasi';
import KegiatanDPR from './pages/KegiatanDPR/KegiatanDPR';
import Publikasi from './pages/Publikasi/Publikasi';
import Dapil from './pages/Dapil/Dapil';
import RumahAspirasi from "./pages/Aspirasi/RumahAspirasi";
import MitraKerja from "./pages/MitraKerja/MitraKerja";

import ScrollToTop from './components/Reuseable/ScrollToTop';

function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/aspirasi" element={<Aspirasi />} />
        <Route path="/kegiatandpr" element={<KegiatanDPR />} />
        <Route path="/publikasi" element={<Publikasi />} />
        <Route path="/dapil" element={<Dapil />} />
        <Route path="/aspirasi/rumah-aspirasi" element={<RumahAspirasi />} />
        <Route path="/mitrakerja/mitra-kerja" element={<MitraKerja />} /> 
      </Routes>
    </Layout>
  );
}

export default App;