import { useRef } from "react";
import PalletCard from "./PalletCard";
import ProgressBar from "./progressbar/ProgressBar";
import { Trash2 } from "lucide-react";
import { useGradient } from "../context/GradientContxt";

export default function ColorPalletControl({ card }) {
  const { cards, handleDelete, handlePickColor, handleRandomizeColor, handleSetColor, handleSetPosition } = useGradient();
  const colorInputRef = useRef(null);

  const openPicker = () => {
    colorInputRef.current.click();
  };

  return (
    <div className="mb-3 sm:mb-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-2 
                      bg-background-tertiary border border-border-light rounded-xl p-3 sm:p-3
                      hover:border-accent transition-all duration-300 hover:shadow-inner-glow">
        
        <div className="flex-shrink-0">
          <div className="h-8 w-8 sm:h-9 sm:w-9 bg-gradient-primary rounded-full 
                          flex items-center justify-center text-foreground font-bold text-sm sm:text-base
                          shadow-glow hover:shadow-glow-accent transition-all duration-300">
            {card.id}
          </div>
        </div>

        <div className="flex-shrink-0 w-full sm:w-auto">
          <div className="bg-background border border-border rounded-lg p-2 sm:p-3
                          hover:border-border-light transition-colors duration-200">
            <PalletCard
              handleRandomizeColor={() => handleRandomizeColor(card.id)}
              color={card.color}
              handlePickColor={() => handlePickColor(card.id)}
              handleSetColor={openPicker}
              refSam={colorInputRef}
              onChange={(e) => handleSetColor(card.id, e.target.value)}
            />
          </div>
        </div>

        <div className="flex-grow w-full sm:w-auto min-w-0">
          <div className="space-y-2 sm:space-y-3">
            <div className="flex items-center justify-between gap-1 px-1">
              <span className="text-xs sm:text-sm text-foreground-muted font-medium">
                Position
              </span>
              <span className="text-xs sm:text-sm text-accent font-bold">
                {card.position}%
              </span>
            </div>
            
            <div className="w-full max-w-xs sm:max-w-sm lg:max-w-md">
              <ProgressBar
                min={0}
                max={100}
                value={card.position}
                setValue={(val) => handleSetPosition(card.id, val)}
              />
            </div>
          </div>
        </div>

        <div className="flex-shrink-0 self-start sm:self-center">
          <button
            disabled={cards.length <= 2}
            onClick={() => handleDelete(card.id)}
            className={`p-2 sm:p-2.5 rounded-lg transition-all duration-300 border
                       ${cards.length <= 2
                         ? "cursor-not-allowed text-foreground-disabled bg-background border-border opacity-50"
                         : "cursor-pointer text-foreground-muted hover:text-danger hover:bg-danger/10 border-border hover:border-danger active:scale-95"
                       }`}
            aria-label={cards.length <= 2 ? "Cannot delete (minimum 2 colors required)" : "Delete color stop"}
          >
            <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}