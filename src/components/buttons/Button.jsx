import React from "react";

export default function Button({ onClick, name, active }) {
  return (
    <button
      className={`rounded-lg font-bold border-none py-3 px-4 sm:px-6 lg:px-8 xl:px-12 transition-colors duration-300
        ${active 
          ? "bg-gradient-primary text-foreground shadow-glow" 
          : "bg-background-quaternary text-foreground-muted hover:bg-border-light hover:text-foreground"
        }
      `}
      onClick={onClick}
    >
      {name}
    </button>
  );
}