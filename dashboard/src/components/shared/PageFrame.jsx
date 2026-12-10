import React from 'react';

/**
 * PageFrame
 *
 * Shared outer blueprint-card wrapper used by every screen/page.
 * Wraps children in the same rounded, bordered, shadowed card frame
 * that all 5 screens share — keeping that look consistent from one file.
 *
 * Props:
 *   children  – Page content
 *   className – Optional extra Tailwind classes
 */
export function PageFrame({ children, className = '' }) {
  return (
    <main className="flex-1 max-w-xl md:max-w-2xl lg:max-w-3xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center">
      <div
        className={`w-full bg-theme-card blueprint-border rounded-2xl shadow-xl overflow-hidden flex flex-col min-h-[680px] transition-colors duration-300 ${className}`}
      >
        {children}
      </div>
    </main>
  );
}
