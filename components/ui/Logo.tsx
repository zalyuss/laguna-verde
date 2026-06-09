import { LeafIcon } from "./Icons";

export default function Logo({
  className = "",
  textClassName = "",
  markClassName = "text-gold",
}: {
  className?: string;
  textClassName?: string;
  markClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LeafIcon className={`h-6 w-6 shrink-0 ${markClassName}`} />
      <span className={`font-serif text-xl leading-none tracking-wide ${textClassName}`}>
        Laguna Verde
      </span>
    </span>
  );
}
