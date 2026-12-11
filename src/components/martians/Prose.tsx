/** Admin-written long text: blank lines start a new paragraph, single line breaks are kept. */
export function Prose({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (paragraphs.length === 0) return null;
  return (
    <div
      className={`flex flex-col gap-5 text-[18px] leading-[1.75] text-muted ${className ?? ""}`}
    >
      {paragraphs.map((p, i) => (
        <p key={i} className="whitespace-pre-line">
          {p}
        </p>
      ))}
    </div>
  );
}
