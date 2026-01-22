import { useState } from "react";
import styles from "../Home.module.css"; // sesuaikan path kalau file kamu beda folder

const books = [
  { id: 1, title: "Menjaga Nadi Negeri", price: "Rp 150.000", desc: "Membangun kesadaran hukum dan demokrasi untuk Indonesia." },
  { id: 2, title: "Menjaga Nadi Negeri", price: "Rp 150.000", desc: "Pemikiran strategis tentang legislasi nasional." },
  { id: 3, title: "Menjaga Nadi Negeri", price: "Rp 150.000", desc: "Perjuangan aspirasi rakyat secara konstitusional." },
  { id: 4, title: "Menjaga Nadi Negeri", price: "Rp 150.000", desc: "Dinamika politik di Senayan." },
];

const duplicatedBooks = [...books, ...books, ...books];

export default function HomeBookSection() {
  const [hovered, setHovered] = useState(null);
  const [paused, setPaused] = useState(false);

  return (
    <section className="bg-[#F0F4F8] py-24 overflow-hidden">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-5 mb-16">
        <div className="flex gap-2 mb-4">
          <span className="w-14 h-1 bg-[#003286]" />
          <span className="w-8 h-1 bg-[#FFB703]" />
          <span className="w-4 h-1 bg-gray-300" />
        </div>
        <h2 className="text-5xl font-bold text-[#003286]">Buku</h2>
      </div>

      {/* CAROUSEL */}
      <div
        className="relative w-full"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className={`flex w-max ${styles.bookCarouselTrack} ${
            paused ? styles.bookCarouselPaused : ""
          }`}
        >
          {duplicatedBooks.map((book, index) => {
            const active = hovered === index;

            return (
              <div
                key={`${book.id}-${index}`}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                className={`relative mx-8 w-[240px] h-[360px] transition-all duration-300 ${
                  active ? "scale-110 -translate-y-3 z-20" : ""
                }`}
              >
                {/* COVER */}
                <img
                  src="/images/buku-nadi.jpeg"
                  alt={book.title}
                  className="w-full h-full object-cover rounded-lg shadow-xl"
                  draggable={false}
                />

                {/* POPUP */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 w-[260px] bg-white rounded-xl p-4
                    border-2 border-[#FFB703] shadow-2xl text-center transition-all duration-300
                    ${active ? "opacity-100 visible -bottom-16" : "opacity-0 invisible -bottom-6"}`}
                >
                  <p className="font-bold text-[#003286] text-lg">{book.price}</p>
                  <p className="text-sm text-gray-600 mt-1">{book.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* BUTTON */}
      <div className="flex justify-center mt-20">
        <button className="px-16 py-4 text-lg font-semibold bg-[#2d68b0] text-white rounded-lg shadow-lg transition hover:scale-105 hover:bg-[#24528A]">
          Beli
        </button>
      </div>
    </section>
  );
}
