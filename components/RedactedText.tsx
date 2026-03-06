'use client';

interface Props {
  text: string;
  redactedWords: string[];
}

export default function RedactedText({ text, redactedWords }: Props) {
  if (!redactedWords || redactedWords.length === 0) {
    return <span>{text}</span>;
  }

  // Build regex to find redacted words (case insensitive, whole words)
  const pattern = redactedWords
    .filter(w => w && w.length > 0)
    .map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');

  if (!pattern) return <span>{text}</span>;

  const regex = new RegExp(`(${pattern})`, 'gi');
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, i) => {
        const isRedacted = redactedWords.some(w =>
          w.toLowerCase() === part.toLowerCase()
        );
        if (isRedacted) {
          return (
            <span key={i} className="redacted" title="[CLASSIFIED]">
              {part}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}
