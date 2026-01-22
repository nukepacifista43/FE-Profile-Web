import HeroContainer from "../../../components/layout/HeroContainer";
import HeroWave from "../../../components/ui/HeroWave/HeroWave";

export default function HeroHome() {
  return (
    <div className="relative w-full bg-[#F4F4F4] overflow-visible">
      <section className="relative w-full leading-none">
        <HeroContainer
          imageSrc="/images/hero-hinca-bg.jpeg"
          imageAlt="Hinca Pandjaitan"
          className="relative overflow-visible"
        >
          {/* Konten */}
          <div className="relative z-30 max-w-7xl mx-auto px-5 pt-24 md:pt-28 pb-24">
            <div className="max-w-2xl text-white">
              <h2 className="text-base md:text-lg font-medium opacity-90 mb-2">
                Mengenal lebih dekat
              </h2>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                HINCA PANDJAITAN XIII
              </h1>
              <p className="text-sm md:text-base leading-relaxed opacity-85">
                Hinca Pandjaitan adalah politikus Indonesia, anggota DPR RI, dan pakar hukum pidana.
                Ia dikenal vokal dalam isu legislasi, penegakan hukum, serta demokrasi.
              </p>

              <button className="mt-7 inline-flex items-center gap-2 font-semibold text-[#FFB703] hover:opacity-90 transition">
                Lihat selengkapnya <span className="text-xl">→</span>
              </button>
            </div>
          </div>

          {/* Map background */}
          <div className="absolute inset-x-0 bottom-[14%] z-10 w-full h-[240px] pointer-events-none opacity-30">
            <img
              src="/images/indo-map.png"
              alt="Map Indonesia"
              className="w-full h-full object-contain object-bottom"
            />
          </div>

          {/* Wave */}
          <HeroWave
            height={220}     // ✅ kunci: jangan 400
            rotate={0}
            opacity={1}
            className="z-20 pointer-events-none"
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: "-2px",
              width: "100%",
            }}
          />
        </HeroContainer>
      </section>
    </div>
  );
}
