import React from 'react';
import { Routes, Route } from 'react-router-dom'; 
import Layout from './components/Layout';
import Home from './pages/Home/Home';
import Profil from './pages/Profil/Profil'
import Aspirasi from './pages/Aspirasi/Aspirasi';
import KegiatanDPR from './pages/KegiatanDPR/KegiatanDPR';
import Publikasi from './pages/Publikasi/Publikasi';
import Dapil from './pages/Dapil/Dapil';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/aspirasi" element={<Aspirasi />} />
        <Route path="/kegiatandpr" element={<KegiatanDPR />} />
        <Route path="/publikasi" element={<Publikasi />} />
        <Route path="/dapil" element={<Dapil />} />
      </Routes>
    </Layout>
  );
}

export default App;