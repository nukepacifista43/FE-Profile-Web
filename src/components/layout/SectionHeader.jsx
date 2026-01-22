export default function SectionHeader({ title, className = "" }) {
  return (
    <div className={`flex flex-col items-start ${className}`}>
      <div className="flex gap-2 mb-4">
        <span className="w-14 h-1 bg-[#003286]" />
        <span className="w-8 h-1 bg-[#FFB703]" />
        <span className="w-4 h-1 bg-gray-300" />
      </div>
      <h2 className="text-5xl font-bold text-[#003286]">{title}</h2>
    </div>
  );
}
