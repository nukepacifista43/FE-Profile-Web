import Section from "../../../components/layout/Section";
import Container from "../../../components/layout/Container";

export default function AspirasiSection() {
  return (
    <Section className="relative bg-[#003286] text-white py-24">
      <div
        className="absolute inset-0"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)" }}
      />
      <Container className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Dengar, Catat, Perjuangkan</h2>
          <p className="mt-4 text-lg opacity-90">Tulis aspirasi Anda hari ini.</p>

          <button className="mt-8 bg-[#FFB703] text-black font-bold px-8 py-3 rounded-lg transition hover:scale-105">
            Selengkapnya
          </button>
        </div>

        {/* Right - Form */}
        <div className="space-y-4">
          <input className="w-full rounded-lg px-5 py-4 text-black outline-none" type="email" placeholder="Ketikan Email Anda" />
          <input className="w-full rounded-lg px-5 py-4 text-black outline-none" type="text" placeholder="Judul Aspirasi" />
          <textarea className="w-full rounded-lg px-5 py-4 text-black outline-none h-32 resize-none" placeholder="Sampaikan Aspirasi anda" />
          <button className="w-full rounded-lg px-5 py-4 bg-[#305891] border border-[#5a8bc9] font-semibold underline transition hover:bg-[#4a7ec2]">
            Kirim aspirasi
          </button>
        </div>
      </Container>
    </Section>
  );
}
