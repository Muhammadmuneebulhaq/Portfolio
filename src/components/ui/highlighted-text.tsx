function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function HighlightedText({
  text,
  highlights = [],
  className,
}: {
  text: string;
  highlights?: string[];
  className?: string;
}) {
  const terms = Array.from(
    new Set(
      highlights
        .map((term) => term.trim())
        .filter((term) => term.length >= 2),
    ),
  ).sort((a, b) => b.length - a.length);

  if (terms.length === 0) return <>{text}</>;

  const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "gi");
  const parts = text.split(pattern);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        const isMatch = terms.some(
          (term) => term.toLocaleLowerCase() === part.toLocaleLowerCase(),
        );

        if (!isMatch) return <span key={index}>{part}</span>;

        return (
          <mark
            key={index}
            className="rounded-sm bg-accent/10 px-0.5 font-medium text-ink"
          >
            {part}
          </mark>
        );
      })}
    </span>
  );
}
