import { Fragment } from 'react';

type AgentBioProps = {
  text?: string | null;
  className?: string;
};

export function AgentBio({ text, className }: AgentBioProps) {
  const paragraphs = (text || '')
    .split(/\r?\n[\t ]*\r?\n+/)
    .map(paragraph => paragraph.trim())
    .filter(Boolean);

  if (!paragraphs.length) return null;

  return (
    <div className={className}>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>
          {paragraph.split(/\r?\n/).map((line, lineIndex, lines) => (
            <Fragment key={lineIndex}>
              {line}
              {lineIndex < lines.length - 1 ? <br /> : null}
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}
