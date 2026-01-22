import Section from "../../../components/layout/Section";
import Container from "../../../components/layout/Container";
import SectionHeader from "../../../components/layout/Sectionheader";

const smallNews = [1, 2, 3];

export default function NewsSection() {
  return (
    <Section className="bg-[#F8F9FC] py-24">
      <Container>
        <SectionHeader title="Berita Terkini" className="mb-10" />

        {/* Tabs (mock) */}
        <div className="flex flex-wrap gap-8 mb-10 text-lg md:text-2xl">
          <button className="font-bold text-[#FFB703]">All</button>
          <button className="text-gray-400 hover:text-gray-600 transition">Opini</button>
          <button className="text-gray-400 hover:text-gray-600 transition">Rapat</button>
          <button className="text-gray-400 hover:text-gray-600 transition">Wawancara</button>
          <button className="text-gray-400 hover:text-gray-600 transition">Dapil</button>
        </div>

        {/* Featured */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm flex flex-col lg:flex-row mb-10">
          <div className="lg:w-1/2 h-[280px] lg:h-auto overflow-hidden">
            <img src="/images/hero-hinca-bg.jpeg" alt="Berita Utama" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
          </div>
          <div className="lg:w-1/2 p-8 flex flex-col">
            <span className="inline-flex self-start bg-gray-200 text-gray-700 text-xs font-semibold px-3 py-1 rounded-md">
              Opini
            </span>
            <h3 className="mt-4 text-2xl font-extrabold text-black leading-snug">
              Makanan Hinca Selama kunjungan di Asahan dan sekitarnya
            </h3>
            <div className="mt-auto pt-6 text-sm text-gray-500 flex items-center gap-2">
              <span>📅</span> 15 Desember 2025
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {smallNews.map((_, idx) => (
            <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm hover:-translate-y-1 transition">
              <div className="h-[200px] overflow-hidden">
                <img src="/images/hero-hinca-bg.jpeg" alt="Berita" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
              <div className="p-6 flex flex-col h-[220px]">
                <span className="inline-flex self-start bg-gray-200 text-gray-700 text-xs font-semibold px-3 py-1 rounded-md">
                  Opini
                </span>
                <h4 className="mt-3 text-lg font-extrabold leading-snug">
                  Makanan Hinca Selama kunjungan di Asahan dan sekitarnya
                </h4>
                <div className="mt-auto pt-5 text-sm text-gray-500 flex items-center gap-2">
                  <span>📅</span> 15 Desember 2025
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
