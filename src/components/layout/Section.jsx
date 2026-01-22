export default function Section({ children, className = "", as: Tag = "section" }) {
  return <Tag className={`w-full ${className}`}>{children}</Tag>;
}
