import Section from "../../../components/layout/Section";
import Container from "../../../components/layout/Container";
import SectionHeader from "../../../components/layout/Sectionheader";

const services = [
  { title: "PEMILU", icon: "/images/icon-pemilu.png", href: "#pemilu" },
  { title: "PUBLIKASI", icon: "/images/icon-publikasi.png", href: "#publikasi" },
  { title: "KEGIATAN DPR", icon: "/images/icon-dpr.png", href: "#dpr" },
];

export default function QuickServices() {
  return (
    <Section className="relative bg-[#F9F9F9] py-24 overflow-hidden">
      {/* Map background */}
      <img
        src="/images/indo-map.png"
        alt="Map Background"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] opacity-20"
      />

      <Container className="relative">
        <SectionHeader title="Layanan Cepat" className="mb-14" />

        <div className="flex flex-wrap justify-center gap-8">
          {services.map((s) => (
            <a
              key={s.title}
              href={s.href}
              className="group w-[262px] h-[276px] bg-[#003286] text-white border-[3px] border-transparent
                         shadow-lg transition hover:-translate-y-1"
              style={{
                background:
                  "linear-gradient(#003286,#003286) padding-box, linear-gradient(to bottom right,#E43681,#3658BA) border-box",
                borderRadius:
                  s.title === "PEMILU"
                    ? "0px 50px 50px 0px"
                    : s.title === "PUBLIKASI"
                    ? "50px"
                    : "50px 0px 0px 50px",
              }}
            >
              <div className="h-full flex flex-col items-center justify-center">
                <div className="h-[100px] w-full flex items-center justify-center mb-3">
                  <img src={s.icon} alt={s.title} className="h-[72px] w-auto object-contain" />
                </div>
                <h3 className="font-bold tracking-widest">{s.title}</h3>
                <span className="mt-5 inline-flex px-5 py-2 text-xs bg-white/20 border border-white/30 rounded-md">
                  Selengkapnya
                </span>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </Section>
  );
}
