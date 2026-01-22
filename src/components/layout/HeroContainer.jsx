export default function HeroContainer({ imageSrc, imageAlt, children, className = "" }) {
  return (
    <section className={`relative w-full bg-[#F4F4F4] ${className}`}>
      <img
        src={imageSrc}
        alt={imageAlt}
        className="block w-full h-auto object-contain"
      />
      {/* Slot untuk wave / overlay */}
      {children}
    </section>
  );
}
