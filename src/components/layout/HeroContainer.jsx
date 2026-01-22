// src/components/layout/HeroContainer.jsx
export default function HeroContainer({
  imageSrc,
  imageAlt,
  children,
  className = "",
}) {
  return (
    <section className={`relative w-full ${className}`}>
      {/* Anchor image (mirip Home lama: width 100%, height auto) */}
      <img
        src={imageSrc}
        alt={imageAlt}
        className="block w-full h-auto"
        draggable={false}
      />

      {/* Overlay layer (untuk konten, map, wave, dll) */}
      <div className="absolute inset-0">{children}</div>
    </section>
  );
}
