// src/pages/Home/Sections/HomeBookSection.jsx
import { useEffect, useMemo, useState } from "react";

const books = [
  { id: 1, title: "Menjaga Nadi Negeri", cover: "/images/buku-nadi.jpeg" },
  { id: 2, title: "Menjaga Nadi Negeri", cover: "/images/buku-nadi.jpeg" },
  { id: 3, title: "Menjaga Nadi Negeri", cover: "/images/buku-nadi.jpeg" },
  { id: 4, title: "Menjaga Nadi Negeri", cover: "/images/buku-nadi.jpeg" },
];

export default function HomeBookSection() {
  const VISIBLE = 4;
  const INTERVAL_MS = 2800;

  // mimic home lama: card 240x360 dan spacing antar card (margin 0 30px)
  const CARD_W = 240;
  const GAP = 60;
  const STEP = CARD_W + GAP;

  const trackData = useMemo(() => [...books, ...books], []);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [enableTransition, setEnableTransition] = useState(true);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((p) => p + 1), INTERVAL_MS);
    return () => clearInterval(t);
  }, [paused]);

  // reset setelah melewati panjang asli (seamless)
  useEffect(() => {
    if (index < books.length) return;
    const t = setTimeout(() => {
      setEnableTransition(false);
      setIndex(0);
      requestAnimationFrame(() => setEnableTransition(true));
    }, 420);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <section className="bg-[#F0F4F8] py-[100px] overflow-hidden">
      {/* container ala home lama: max 1200/1300 + padding 5% */}
      <div className="mx-auto w-full max-w-[1200px] xl:max-w-[1300px] px-[5%]">
        {/* HEADER ala home lama */}
        <div className="mb-12 flex flex-col items-start">
          <div className="flex gap-2 mb-5">
            <span className="w-[54px] h-[23px] bg-[#003286] rounded-[2px]" />
            <span className="w-[33px] h-[23px] bg-[#FFB703] rounded-[2px]" />
            <span className="w-[18px] h-[23px] bg-[#D9D9D9] rounded-[2px]" />
          </div>
          <h2 className="text-[#003286] text-[48px] leading-[1.15] font-[700]">
            Buku
          </h2>
        </div>

        {/* FRAME 4 COVER */}
        <div
          className="mx-auto"
          style={{ width: VISIBLE * CARD_W + (VISIBLE - 1) * GAP }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              className="flex"
              style={{
                gap: `${GAP}px`,
                transform: `translateX(-${index * STEP}px)`,
                transition: enableTransition
                  ? "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "none",
                willChange: "transform",
              }}
            >
              {trackData.map((b, i) => (
                <div
                  key={`${b.id}-${i}`}
                  className="shrink-0"
                  style={{ width: CARD_W }}
                >
                  <div className="relative w-full h-[360px] rounded-lg overflow-hidden shadow-[0_10px_15px_rgba(0,0,0,0.20)] bg-white">
                    <img
                      src={b.cover}
                      alt={b.title}
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 text-center text-xs text-gray-500">
            {paused ? "Pause" : "Auto-rotate"} • Hover untuk berhenti
          </div>
        </div>

        {/* BUTTON ala home lama */}
        <div className="mt-[60px] flex justify-center">
          <button className="px-[60px] py-[15px] text-[20px] font-semibold bg-[#2d68b0] text-white rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.2)] transition hover:scale-105 hover:bg-[#24528A]">
            Beli
          </button>
        </div>
      </div>
    </section>
  );
}
