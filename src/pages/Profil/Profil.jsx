// src/pages/Profil.jsx
import React, { useState } from 'react';
import { profilStyles } from './profilStyles'; 
import { theme } from '../Home/HomeStyles'; 

const Profil = () => {
  // STATE TOGGLE
  const [showPendidikan, setShowPendidikan] = useState(true);
  const [showKerja, setShowKerja] = useState(true);
  const [showDPR, setShowDPR] = useState(true);
  const [showOrganisasi, setShowOrganisasi] = useState(true);

  // --- DATA ---
  const eduData = [
    { title: "Sarjana Hukum", inst: "Universitas HKBP Nommensen", year: "1983-1987", logo: "logo-hkbp.png" },
    { title: "Magister Hukum Tata Negara", inst: "Universitas Padjadjaran", year: "1990-1992", logo: "logo-unpad.png" },
    { title: "Doktor Hukum Tata Negara", inst: "Universitas Pelita Harapan", year: "2008-2011", logo: "logo-uph.png" }
  ];

  const kerjaData = [
    { title: "Asisten Dosen", inst: "Fakultas Hukum Universitas HKBP Nommensen", year: "1987 - 1993", logo: "logo-hkbp.png" },
    { title: "Dosen", inst: "Fakultas Hukum Universitas Katolik Atma Jaya", year: "1993 - 1999", logo: "logo-atmajaya.png" },
    { title: "Ombudsperson", inst: "Media Law Ombudsperson Internews", year: "1999 - 2002", logo: "logo-internews.png" },
    { title: "TV Host", inst: "Host program di TVRI", year: "1999 - 2010", logo: "logo-tvri.png" },
    { title: "Staf Ahli", inst: "Komisi II Dewan Pers Indonesia", year: "2000 - 2006", logo: "logo-dewanpers.png" },
    { title: "Direktur", inst: "Indonesia Media Law and Policy Centre", year: "2000 - 2006", logo: "logo-imlpc.png" },
    { title: "Founder", inst: "LQQ Media Law Offices", year: "2003", logo: "logo-lqq.png" }
  ];

  const dprData = [
    { title: "2018 - 2019", inst: "Anggota Komisi III DPR RI", year: "Fraksi Partai Demokrat", logo: "logo-dpr.png" },
    { title: "2019 - 2024", inst: "Anggota Komisi III DPR RI", year: "Fraksi Partai Demokrat", logo: "logo-dpr.png" },
    { title: "2024 - 2029", inst: "Anggota Komisi III DPR RI", year: "Fraksi Partai Demokrat", logo: "logo-dpr.png" }
  ];

  const orgData = [
    { title: "2005 - 2007", inst: "Komite Etika PSSI", year: "PSSI", logo: "logo-pssi.png" },
    { title: "2015 - 2020", inst: "Sekjen DPP Partai Demokrat", year: "Partai Demokrat", logo: "logo-demokrat.png" },
    { title: "2014 - 2015", inst: "Interpol Match Fixing", year: "FIFA", logo: "logo-fifa.png" }
  ];

  const ImgWithFallback = ({ src, alt, style }) => (
    <img 
      src={`/images/riwayat/${src}`} 
      alt={alt} 
      style={style}
      onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/100?text=LOGO"; }}
    />
  );

  return (
    <>
      {/* HERO SECTION */}
      <section style={profilStyles.heroSection}>
        <div style={profilStyles.imageContainer}>
             <img src="/images/profil-hero-bg.png" alt="Hinca Pandjaitan" style={profilStyles.heroImage} />
        </div>
        <img src="/images/indo-map.png" alt="Peta" style={profilStyles.mapLayer} />
        <div style={profilStyles.svgWrapper}>
             <svg width="100%" height="auto" viewBox="0 0 1440 572" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path d="M0 15L218.961 214.921C241.36 235.372 268.117 250.461 297.208 259.046L674.275 370.318C712.236 381.52 752.669 381.207 790.452 369.418L1140.6 260.167C1170.45 250.852 1197.7 234.667 1220.17 212.91L1440 0V447H0V15Z" fill="#5078B1"/>
                <path d="M0 156.389C0 134.117 26.1748 122.154 43.0152 136.73L214.949 285.539C217.621 287.853 220.738 289.597 224.108 290.665L669.292 431.781C709.715 444.595 753.165 444.228 793.366 430.735L1210.39 290.762C1213.76 289.63 1216.86 287.818 1219.51 285.439L1396.61 126.053C1413.34 110.995 1440 122.869 1440 145.379V454.359C1440 467.764 1429.81 478.971 1416.47 480.242L733.927 545.269C732.313 545.423 730.687 545.425 729.072 545.276L23.611 480.179C10.2341 478.944 0 467.723 0 454.289V156.389Z" fill="#B8D3EA"/>
                <g filter="url(#filter0_d_98_244)">
                 <path d="M-11 279.418C-11 231.954 44.3459 206.013 80.826 236.378L202.206 337.412C207.839 342.1 214.337 345.637 221.332 347.823L712.453 501.263C723.632 504.756 735.624 504.656 746.742 500.977L1208.28 348.288C1215.8 345.799 1222.71 341.744 1228.55 336.389L1353.14 222.095C1389.06 189.151 1447 214.627 1447 263.363V488.177L735.438 563.388C731.585 563.795 727.701 563.801 723.848 563.407L-11 488.177V279.418Z" fill="url(#paint0_radial_98_244)"/>
                </g>
                 <defs>
                 <filter id="filter0_d_98_244" x="-15" y="207.252" width="1466" height="364.446" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                 <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                 <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                 <feOffset dy="4"/>
                 <feGaussianBlur stdDeviation="2"/>
                 <feComposite in2="hardAlpha" operator="out"/>
                 <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                 <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_98_244"/>
                 <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_98_244" result="shape"/>
                 </filter>
                 <radialGradient id="paint0_radial_98_244" cx="0" cy="0" r="1" gradientTransform="matrix(741.656 515.718 -511.111 729.249 718 -259)" gradientUnits="userSpaceOnUse">
                 <stop stopColor="#FEFEFF"/>
                 <stop offset="0.146035" stopColor="#FEFEFF"/>
                 <stop offset="0.336398" stopColor="#1970B8"/>
                 <stop offset="0.467904" stopColor="#1970B8"/>
                 <stop offset="0.696666" stopColor="#7BADD7"/>
                 <stop offset="1" stopColor="#FEFEFF"/>
                 </radialGradient>
                 </defs>
             </svg>
        </div>
      </section>

      {/* BIOGRAFI */}
      <section style={profilStyles.contentSection}>
        <div style={profilStyles.contentContainer}>
          <div style={profilStyles.headerRow}>
            <div>
              <div style={profilStyles.decoBoxContainer}>
                <div style={{...profilStyles.decoBox, width: '54px', height: '23px', backgroundColor: theme.colors.primaryBlue}}></div>
                <div style={{...profilStyles.decoBox, width: '33px', height: '23px', backgroundColor: theme.colors.secondaryYellow}}></div>
                <div style={{...profilStyles.decoBox, width: '18px', height: '23px', backgroundColor: theme.colors.decoGray}}></div>
              </div>
              <h1 style={profilStyles.pageTitle}>Tentang HINCA</h1>
            </div>
            <a href="#" style={profilStyles.shareLink}>
              Bagikan
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>
            </a>
          </div>
          <div style={profilStyles.bioWrapper}>
            <p style={profilStyles.bioText}>
              <span style={profilStyles.highlightName}>Dr. Hinca IP Pandjaitan XIII, SH, MH, ACCS,</span> adalah seorang politisi... (Konten Lengkap...)
            </p>
          </div>
        </div>
      </section>

      {/* 1. PENDIDIKAN */}
      <section style={profilStyles.commonSection}>
        <div style={profilStyles.commonContainer}>
          <div style={profilStyles.commonHeader} onClick={() => setShowPendidikan(!showPendidikan)}>
            <div style={profilStyles.boxWrapper}>
              <div style={{width: '54px', height: '23px', backgroundColor: '#003286'}}></div>
              <div style={{width: '33px', height: '23px', backgroundColor: '#F2B705'}}></div>
              <div style={{width: '18px', height: '23px', backgroundColor: '#D9D9D9'}}></div>
            </div>
            <h2 style={profilStyles.commonTitle}>Pendidikan</h2>
            <div style={{...profilStyles.toggleArrow, transform: showPendidikan ? 'rotate(180deg)' : 'rotate(0deg)'}}>▼</div>
          </div>
          {showPendidikan && (
            <div style={profilStyles.commonList}>
              {eduData.map((item, idx) => (
                <div key={idx} style={profilStyles.commonItem}>
                  <ImgWithFallback src={item.logo} alt={item.inst} style={profilStyles.itemLogo} />
                  <div style={profilStyles.textContent}>
                    <h3 style={profilStyles.textTitle}>{item.title}</h3>
                    <p style={profilStyles.textSubtitle}>{item.inst}</p>
                    <p style={profilStyles.textSubtitle}>{item.year}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. RIWAYAT KERJA */}
      <section style={{...profilStyles.commonSection, paddingTop: 0}}>
        <div style={profilStyles.commonContainer}>
          <div style={profilStyles.commonHeader} onClick={() => setShowKerja(!showKerja)}>
            <div style={profilStyles.boxWrapper}>
              <div style={{width: '54px', height: '23px', backgroundColor: '#003286'}}></div>
              <div style={{width: '33px', height: '23px', backgroundColor: '#F2B705'}}></div>
              <div style={{width: '18px', height: '23px', backgroundColor: '#D9D9D9'}}></div>
            </div>
            <h2 style={profilStyles.commonTitle}>Riwayat Kerja</h2>
            <div style={{...profilStyles.toggleArrow, transform: showKerja ? 'rotate(180deg)' : 'rotate(0deg)'}}>▼</div>
          </div>
          {showKerja && (
            <div style={profilStyles.commonList}>
              {kerjaData.map((item, idx) => (
                <div key={idx} style={profilStyles.commonItem}>
                  <ImgWithFallback src={item.logo} alt={item.inst} style={profilStyles.itemLogo} />
                  <div style={profilStyles.textContent}>
                    <h3 style={profilStyles.textTitle}>{item.title}</h3>
                    <p style={profilStyles.textSubtitle}>{item.inst}</p>
                    <p style={profilStyles.textSubtitle}>{item.year}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. RIWAYAT DPR */}
      <section style={{...profilStyles.commonSection, paddingTop: 0}}>
        <div style={profilStyles.commonContainer}>
          <div style={profilStyles.commonHeader} onClick={() => setShowDPR(!showDPR)}>
            <div style={profilStyles.boxWrapper}>
              <div style={{width: '54px', height: '23px', backgroundColor: '#003286'}}></div>
              <div style={{width: '33px', height: '23px', backgroundColor: '#F2B705'}}></div>
              <div style={{width: '18px', height: '23px', backgroundColor: '#D9D9D9'}}></div>
            </div>
            <h2 style={profilStyles.commonTitle}>Riwayat DPR</h2>
            <div style={{...profilStyles.toggleArrow, transform: showDPR ? 'rotate(180deg)' : 'rotate(0deg)'}}>▼</div>
          </div>
          {showDPR && (
            <div style={profilStyles.commonList}>
              {dprData.map((item, idx) => (
                <div key={idx} style={profilStyles.commonItem}>
                  <ImgWithFallback src={item.logo} alt={item.inst} style={profilStyles.itemLogo} />
                  <div style={profilStyles.textContent}>
                    <h3 style={profilStyles.textTitle}>{item.title}</h3>
                    <p style={profilStyles.textSubtitle}>{item.inst}</p>
                    <p style={profilStyles.textSubtitle}>{item.year}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. ORGANISASI */}
      <section style={{...profilStyles.commonSection, paddingTop: 0}}>
        <div style={profilStyles.commonContainer}>
          <div style={profilStyles.commonHeader} onClick={() => setShowOrganisasi(!showOrganisasi)}>
            <div style={profilStyles.boxWrapper}>
              <div style={{width: '54px', height: '23px', backgroundColor: '#003286'}}></div>
              <div style={{width: '33px', height: '23px', backgroundColor: '#F2B705'}}></div>
              <div style={{width: '18px', height: '23px', backgroundColor: '#D9D9D9'}}></div>
            </div>
            <h2 style={profilStyles.commonTitle}>Organisasi</h2>
            <div style={{...profilStyles.toggleArrow, transform: showOrganisasi ? 'rotate(180deg)' : 'rotate(0deg)'}}>▼</div>
          </div>
          {showOrganisasi && (
            <div style={profilStyles.horizontalGrid}>
              {orgData.map((item, idx) => (
                <div key={idx} style={profilStyles.horizontalItem}>
                  <ImgWithFallback src={item.logo} alt={item.inst} style={profilStyles.orgLogo} />
                  <div style={profilStyles.textContent}>
                    <h3 style={profilStyles.textTitle}>{item.title}</h3>
                    <p style={profilStyles.textSubtitle}>{item.inst}</p>
                    <p style={profilStyles.textSubtitle}>{item.year}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

<section style={profilStyles.socialSection}>
        
        {/* 👇 INI KODE GAMBAR PEMBATASNYA 👇 */}
        <img 
          src="/images/divider.png" // Pastikan file ini ada
          alt="Divider Section" 
          style={profilStyles.socialDivider} 
        />

        <div style={profilStyles.socialContainer}>
          {/* 2. Title Section */}
          <h2 style={profilStyles.socialTitle}>Social Media Hinca</h2>
          <p style={profilStyles.socialSubtitle}>ikuti aktivitas dan kabar terbaru</p>

          {/* 3. Gambar Hinca Bulat */}
          <div style={profilStyles.socialImageWrapper}>
            <img 
               src="/images/social-profile.jpg" 
               alt="Social Profile" 
               style={profilStyles.socialProfileImg}
               onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/300"; }}
            />
          </div>

          {/* 4. Social Media Icons */}
          <div style={profilStyles.socialIconsRow}>
            <svg width="0" height="0">
              <linearGradient id="socialGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="25.48%" stopColor="#F2B705" />
                <stop offset="100%" stopColor="#003286" />
              </linearGradient>
            </svg>

            {/* Facebook */}
            <a href="#" style={{display:'block'}}>
               <svg width="60" height="60" viewBox="0 0 24 24" fill="url(#socialGrad)" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
               </svg>
            </a>

            {/* LinkedIn */}
            <a href="#" style={{display:'block'}}>
               <svg width="60" height="60" viewBox="0 0 24 24" fill="url(#socialGrad)" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zm-5.43 6.943v7.357h-2.48v-3.957c0-1.028-.396-1.73-1.353-1.73-.73 0-1.164.512-1.354 1.006-.069.176-.059.42-.059.664v4.017H5.844s.033-6.518 0-7.357h2.48v1.165l.016.024h-.034v-.024c.33-.537.935-1.303 2.277-1.303 1.663 0 2.91 1.139 2.91 3.585l.004.552zM6.88 6.784c-.848 0-1.402.583-1.402 1.348 0 .754.542 1.348 1.37 1.348h.016c.861 0 1.402-.594 1.402-1.348 0-.765-.53-1.348-1.386-1.348z"/>
               </svg>
            </a>

            {/* Instagram */}
            <a href="#" style={{display:'block'}}>
               <svg width="60" height="60" viewBox="0 0 24 24" fill="url(#socialGrad)" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
               </svg>
            </a>

            {/* YouTube */}
            <a href="#" style={{display:'block'}}>
               <svg width="60" height="60" viewBox="0 0 24 24" fill="url(#socialGrad)" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
               </svg>
            </a>
          </div>
        </div>

        {/* SVG Wave 180 Derajat (TETAP SAMA) */}
        <div style={profilStyles.bottomSvgWrapper}>
             <svg width="100%" height="auto" viewBox="0 0 1440 572" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path d="M0 15L218.961 214.921C241.36 235.372 268.117 250.461 297.208 259.046L674.275 370.318C712.236 381.52 752.669 381.207 790.452 369.418L1140.6 260.167C1170.45 250.852 1197.7 234.667 1220.17 212.91L1440 0V447H0V15Z" fill="#5078B1"/>
                <path d="M0 156.389C0 134.117 26.1748 122.154 43.0152 136.73L214.949 285.539C217.621 287.853 220.738 289.597 224.108 290.665L669.292 431.781C709.715 444.595 753.165 444.228 793.366 430.735L1210.39 290.762C1213.76 289.63 1216.86 287.818 1219.51 285.439L1396.61 126.053C1413.34 110.995 1440 122.869 1440 145.379V454.359C1440 467.764 1429.81 478.971 1416.47 480.242L733.927 545.269C732.313 545.423 730.687 545.425 729.072 545.276L23.611 480.179C10.2341 478.944 0 467.723 0 454.289V156.389Z" fill="#B8D3EA"/>
                <g filter="url(#filter0_d_98_244)">
                 <path d="M-11 279.418C-11 231.954 44.3459 206.013 80.826 236.378L202.206 337.412C207.839 342.1 214.337 345.637 221.332 347.823L712.453 501.263C723.632 504.756 735.624 504.656 746.742 500.977L1208.28 348.288C1215.8 345.799 1222.71 341.744 1228.55 336.389L1353.14 222.095C1389.06 189.151 1447 214.627 1447 263.363V488.177L735.438 563.388C731.585 563.795 727.701 563.801 723.848 563.407L-11 488.177V279.418Z" fill="url(#paint0_radial_98_244)"/>
                </g>
             </svg>
        </div>
      </section>
    </>
  );
};
export default Profil;