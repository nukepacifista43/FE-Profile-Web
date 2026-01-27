
import { theme } from '../Home/HomeStyles';

export const profilStyles = {
  // ================= 1. HERO SECTION =================
  
  heroSection: {
    position: 'relative',
    width: '100%',
    height: 'auto', 
    backgroundColor: '#E5EEF7', 
    overflow: 'visible', 
    zIndex: 20,
    margin: 0,
    padding: 0,
    display: 'block',
  },

  imageContainer: {
      width: '100%',
      height: '100%',
      position: 'relative',
      margin: 0,
      padding: 0,
      lineHeight: 0,
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'flex-end',
  },

  heroImage: {
    width: 'clamp(340px, 40vw, 680px)',   // bikin besar & tetap aman
    maxWidth: '680px',
    height: 'auto',
    display: 'block',
    objectFit: 'contain',
    margin: '0',                          // jangan auto-center (biar bisa “kiri”)
    transform: 'translateY(24px)',        // nempel wave (atur kalau perlu)
  },

  mapLayer: {
    position: 'absolute',
    bottom: 0, 
    left: '50%',
    transform: 'translateX(-50%) translateY(120%)',
    width: '100%', 
    height: 'auto',
    zIndex: 5, 
    opacity: 0.8,
    pointerEvents: 'none',
    filter: 'drop-shadow(0px 0px 0px rgba(0, 0, 0, 0.7))',
  },

  svgWrapper: {
    position: 'absolute',
    bottom: 0,             // ⬅️ BUKAN translate bebas
    left: 0,
    width: '100%',
    height: 'auto',
    transform: 'translateY(30%)', // sama persis dengan Home
    zIndex: 30,
    pointerEvents: 'none',
  },

  // ================= 2. KONTEN BIOGRAFI =================
  contentSection: {
    backgroundColor: '#FFFFFF',
    position: 'relative',
    zIndex: 10,
    padding: '30vw 5% 50px 5%', 
    minHeight: '500px',
    display: 'flex',
    justifyContent: 'center',
  },

  contentContainer: {
    maxWidth: '1200px',
    width: '100%',
  },

  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start', 
    marginBottom: '40px',
    flexWrap: 'wrap', 
    gap: '20px',
  },

  decoBoxContainer: {
    display: 'flex',
    gap: '8px',
    marginBottom: '15px', 
  },
  
  decoBox: {
    borderRadius: '2px',
  },

  pageTitle: {
    fontFamily: theme.fonts.heading,
    fontWeight: '700',
    fontSize: '48px',
    color: theme.colors.primaryBlue,
    margin: 0,
    lineHeight: '1.2',
  },
  
  shareLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontFamily: theme.fonts.heading,
    fontSize: '20px',
    fontWeight: '600',
    color: theme.colors.primaryBlue,
    textDecoration: 'none',
    cursor: 'pointer',
    marginBottom: '10px', 
  },

  bioWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px', 
  },

  bioText: {
    fontFamily: theme.fonts.main,
    fontSize: '18px',
    lineHeight: '1.8', 
    color: '#333333',
    textAlign: 'justify', 
    margin: 0,
  },

  highlightName: {
    color: theme.colors.primaryBlue,
    fontWeight: '700',
  },

  // ================= 3. SECTION RIWAYAT (STYLE UMUM) =================
  commonSection: {
    backgroundColor: '#F3F5F9',
    padding: '40px 5%', 
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },

  commonContainer: {
    width: '100%',
    maxWidth: '900px',
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },

  commonHeader: {
    display: 'flex',
    alignItems: 'center', 
    gap: '20px', 
    alignSelf: 'flex-start',
    marginLeft: '25%', 
    cursor: 'pointer', 
    userSelect: 'none',
    transition: 'opacity 0.2s',
  },

  boxWrapper: {
    display: 'flex',
    gap: '6px', 
    height: '23px', 
  },

  commonTitle: {
    fontFamily: "'Lexend', sans-serif",
    fontWeight: '500',
    fontSize: '45px',
    lineHeight: '52px',
    color: '#003286', 
    margin: 0,
  },

  toggleArrow: {
    fontSize: '30px',
    color: '#003286',
    transition: 'transform 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    marginLeft: '10px',
  },

  commonList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '50px',
    alignItems: 'center',
  },

  commonItem: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: '30px', 
    width: '100%',
    maxWidth: '800px',
    paddingLeft: '50%', 
  },

  horizontalGrid: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '50px',
    width: '100%',
    maxWidth: '900px',
    paddingLeft: '50%', 
  },

  horizontalItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    width: '200px',
  },

  itemLogo: {
    width: '100px',
    height: 'auto',
    objectFit: 'contain',
    flexShrink: 0,
  },

  orgLogo: {
    width: '120px',
    height: '120px',
    objectFit: 'contain',
    marginBottom: '15px',
  },

  textContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },

  textTitle: {
    fontFamily: "'Inter', sans-serif",
    fontWeight: '600',
    fontSize: '24px',
    lineHeight: '120%',
    letterSpacing: '-0.02em',
    color: '#000000',
    margin: 0,
  },

  textSubtitle: {
    fontFamily: "'Inter', sans-serif",
    fontWeight: '400',
    fontSize: '16px',
    lineHeight: '140%', 
    color: '#000000',
    margin: 0,
  },

  // ================= 4. SECTION SOCIAL MEDIA (BARU) =================
  socialSection: {
    position: 'relative',
    backgroundColor: '#F3F5F9', // Menyatu dengan section sebelumnya
    padding: '100px 5% 0px 5%', // Padding bawah 0 agar SVG nempel di kaki
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    overflow: 'hidden', // Agar SVG tidak bocor
  },

  // Gambar Pembatas (Garis/Divider)
socialDivider: {
    width: '100%',
    height: 'auto', // Tinggi menyesuaikan proporsi gambar asli
    display: 'block',
    objectFit: 'cover',
    marginBottom: '-100px', // MARGIN NEGATIF: Agar konten di bawahnya (Judul) naik menumpuk ke atas gambar divider (sesuai Figma)
    zIndex: 1, // Di bawah konten teks
    position: 'relative',
  },

  socialContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '20px',
    marginBottom: '150px', // Memberi ruang untuk SVG di bawah
    zIndex: 10, // Di atas SVG
    position: 'relative',
  },

  // Judul Besar "Social Media Hinca"
  socialTitle: {
    fontFamily: "'Lexend', sans-serif",
    fontStyle: 'normal',
    fontWeight: '500',
    fontSize: '64px', // Sesuai Figma
    lineHeight: '120%',
    letterSpacing: '-0.02em',
    color: '#003286',
    margin: 0,
  },

  // Subjudul "ikuti aktivitas..."
  socialSubtitle: {
    fontFamily: "'Lexend', sans-serif",
    fontStyle: 'normal',
    fontWeight: '500',
    fontSize: '48px', // Sesuai Figma
    lineHeight: '133%',
    letterSpacing: '-0.25px',
    color: '#003286',
    margin: 0,
  },

  // Foto Profil Bulat
  socialImageWrapper: {
    marginTop: '50px',
    marginBottom: '30px',
    position: 'relative',
    width: '300px', // Sesuai Figma
    height: '300px',
  },

  socialProfileImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%', // Bulat
    border: '3px solid rgba(0, 0, 0, 0.22)', // Sesuai Figma
    filter: 'drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))', // Shadow
  },

  // Deretan Icon Social Media
  socialIconsRow: {
    display: 'flex',
    gap: '40px',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // SVG Wave di Bawah (Diputar 180 derajat)
  bottomSvgWrapper: {
    position: 'absolute',
    bottom: '-1px', // Tempel bawah
    left: 0,
    width: '100%',
    height: 'auto',
    transform: 'rotate(180deg)', // PUTAR 180 DERAJAT
    lineHeight: 0,
    zIndex: 1, 
    pointerEvents: 'none',
  }
};