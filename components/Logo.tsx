import React from "react";

export function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      aria-label="MeinKündigungsschreiben Logo"
    >
      {/* Main Document Body */}
      <path 
        d="M25 20C25 15.5817 28.5817 12 33 12H58.5858C60.7075 12 62.742 12.8429 64.2426 14.3431L80.6569 30.7574C82.1571 32.258 83 34.2925 83 36.4142V80C83 84.4183 79.4183 88 75 88H33C28.5817 88 25 84.4183 25 80V20Z" 
        className="fill-ink-900" 
      />
      
      {/* Accent Folded Corner */}
      <path 
        d="M59 12V28C59 32.4183 62.5817 36 67 36H83L59 12Z" 
        className="fill-accent-600" 
      />
      
      {/* Success Checkmark */}
      <path 
        d="M42 54L52 64L68 44" 
        stroke="currentColor" 
        strokeWidth="7" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className="text-accent-300" 
      />
      
      {/* Abstract Text Lines */}
      <rect x="42" y="74" width="26" height="4" rx="2" className="fill-ink-500" />
      <rect x="42" y="82" width="16" height="4" rx="2" className="fill-ink-500" />
    </svg>
  );
}