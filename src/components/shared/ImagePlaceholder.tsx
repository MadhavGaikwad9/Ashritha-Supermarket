type ImagePlaceholderProps = {
  label: string;
  className?: string;
};

export default function ImagePlaceholder({
  label,
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex items-center justify-center bg-[#E8EDE5] text-[#14583F] ${className}`}
    >
      <span className="text-sm font-semibold">
        {label}
      </span>
    </div>
  );
}