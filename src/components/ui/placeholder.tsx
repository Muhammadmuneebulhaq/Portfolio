/** Renders text, visibly marking anything that still needs to be written. */
export function Editable({ text }: { text: string }) {
  if (!text.startsWith("[PLACEHOLDER")) return <>{text}</>;
  return (
    <span data-placeholder className="box-decoration-clone rounded-md border border-dashed border-accent/40 bg-accent/5 px-2 py-0.5 font-mono text-[0.8em] leading-loose tracking-normal text-muted">
      {text}
    </span>
  );
}
