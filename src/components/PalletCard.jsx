import { Copy, Pipette, RefreshCw } from "lucide-react";
import { useState } from "react";

export default function PalletCard({ refSam, onChange, handlePickColor, color, handleRandomizeColor, handleSetColor }) {
  const [copied, setCopied] = useState(false);

  const handleCopyColor = async () => {
    try {
      await navigator.clipboard.writeText(color);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy color:', err);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 p-1">
      <input
        ref={refSam}
        type="color"
        defaultValue={color}
        onChange={onChange}
        className="hidden"
      />

      <div
        onClick={handleSetColor}
        className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl cursor-pointer 
                   border-2 border-border hover:border-accent 
                   shadow-md hover:shadow-glow transition-all duration-300 
                   hover:scale-110 active:scale-95 flex-shrink-0"
        style={{ backgroundColor: color }}
        aria-label={`Color preview: ${color}`}
      />

      <div className="flex items-center justify-between bg-background border border-border 
                      text-xs sm:text-sm h-10 sm:h-11 w-full sm:w-32 rounded-lg p-2 sm:p-3
                      hover:border-border-light transition-colors duration-200">
        <span className="text-foreground-secondary font-mono truncate mr-1">
          {color}
        </span>
        <button
          onClick={handleCopyColor}
          className={`flex-shrink-0 transition-all duration-200 hover:scale-110 p-1 rounded
                     ${copied ? 'text-success' : 'text-foreground-muted hover:text-accent'}`}
          aria-label="Copy color code"
        >
          <Copy size={16} className={copied ? 'animate-pulse' : ''} />
        </button>
      </div>

      <div className="flex gap-2 sm:gap-3">
        <button
          onClick={handleRandomizeColor}
          className="flex items-center justify-center p-2 sm:p-2.5 cursor-pointer rounded-lg 
                     bg-background-tertiary border border-border 
                     hover:bg-hover hover:border-accent hover:shadow-glow
                     transition-all duration-300 hover:scale-110 active:scale-95
                     group focus:outline-none focus:ring-2 focus:ring-focus"
          aria-label="Generate random color"
        >
          <RefreshCw
            size={16}
            className="text-foreground-muted group-hover:text-foreground 
                       transition-all duration-300 group-hover:rotate-180"
          />
        </button>

        <button
          onClick={handlePickColor}
          className="flex items-center justify-center p-2 sm:p-2.5 cursor-pointer rounded-lg 
                     bg-background-tertiary border border-border 
                     hover:bg-secondary hover:border-accent hover:shadow-glow-accent
                     transition-all duration-300 hover:scale-110 active:scale-95
                     group focus:outline-none focus:ring-2 focus:ring-focus"
          aria-label="Pick color from screen"
        >
          <Pipette
            size={16}
            className="text-foreground-muted group-hover:text-foreground 
                       transition-all duration-300 group-hover:rotate-12"
          />
        </button>
      </div>
    </div>
  );
}