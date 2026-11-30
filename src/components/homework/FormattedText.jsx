import React from 'react';

// Render inline <u>...</u> tags cleanly with bold underline styling
export default function FormattedText({ text, className = '' }) {
  if (!text) return null;
  const str = text.toString();
  if (!str.includes('<u>')) {
    return <span className={className}>{str}</span>;
  }

  const parts = str.split(/(<u>.*?<\/u>)/g);
  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('<u>') && part.endsWith('</u>')) {
          const content = part.slice(3, -4);
          return (
            <span
              key={index}
              className="underline underline-offset-[3px] decoration-2 decoration-primary font-black text-gray-950 inline-block px-0.5"
            >
              {content}
            </span>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </span>
  );
}
