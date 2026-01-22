import { Link } from "react-router-dom";
import Section from "../../../components/layout/Section";
import Container from "../../../components/layout/Container";

export default function AboutHome() {
  return (
    <Section className="relative bg-white pt-28 pb-24">
      <Container className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          {/* deco */}
          <div className="flex gap-2 mb-5">
            <span className="w-14 h-1 bg-[#003286]" />
            <span className="w-8 h-1 bg-[#FFB703]" />
            <span className="w-4 h-1 bg-gray-300" />
          </div>

          <h2 className="text-[#003286] font-bold leading-tight text-4xl md:text-5xl">
            Mengenal lebih dekat <br /> HINCA PANDJAITAN XIII
          </h2>

          <p className="mt-6 text-gray-800 text-base md:text-lg leading-relaxed text-justify">
            Hinca Panjaitan adalah politikus Indonesia, anggota DPR RI, dan pakar hukum pidana. Ia dikenal vokal dalam isu
            legislasi, penegakan hukum, serta demokrasi. Berpengalaman di dunia akademik dan parlemen, Hinca aktif
            memperjuangkan aspirasi masyarakat melalui kebijakan, dialog publik, dan kerja konstitusional dengan pendekatan
            rasional, tegas, berintegritas, dan berorientasi kepentingan nasional Indonesia.
          </p>

          <Link
            to="/profil"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-[#FFB703] hover:opacity-90 transition"
          >
            Lihat selengkapnya <span className="text-xl">→</span>
          </Link>
        </div>

        {/* Right - video card */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-[694px] h-[420px] md:h-[462px] rounded-[92px] border-2 border-[#B8D3EA] overflow-hidden shadow-lg">
            <img src="/images/hero-hinca-bg.jpeg" alt="Video Thumbnail" className="w-full h-full object-cover" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="w-20 h-20 rounded-full bg-white/70 backdrop-blur flex items-center justify-center transition hover:scale-105">
                <span className="text-[#003286] text-3xl ml-1">▶</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
