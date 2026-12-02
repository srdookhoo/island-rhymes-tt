import React from 'react';
import { Sparkles } from 'lucide-react';

// Comma-separated theme list from a Book record, shown as small tags.
export default function ThemeTags({ themes, className = '' }) {
  const tags = (themes || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  if (!tags.length) return null;

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 rounded-full bg-samaan/10 px-3 py-1 text-sm font-semibold text-samaan"
        >
          <Sparkles className="h-3 w-3" aria-hidden="true" /> {tag}
        </span>
      ))}
    </div>
  );
}