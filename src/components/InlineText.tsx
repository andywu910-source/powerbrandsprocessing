import type { TextPart } from "@/config/content";

export function InlineText({
  parts,
  linkClassName,
}: {
  parts: readonly TextPart[];
  linkClassName: string;
}) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          <span key={index}>{part}</span>
        ) : (
          <a
            key={index}
            href={part.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            {part.text}
          </a>
        ),
      )}
    </>
  );
}
