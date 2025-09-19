import { Circle, SlidersVertical } from "lucide-react";
import ProgressBar from "./progressbar/ProgressBar";
import { useGradient } from "../context/GradientContxt";

export default function Conic() {
  const { conic, handleSetConic } = useGradient();

  return (
    <div className="my-4 space-y-6 sm:space-y-8">
      <div>
        <div className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg mb-3 sm:mb-4">
          <SlidersVertical className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
          <h3 className="text-foreground font-semibold">Angle</h3>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
          <div className="flex-1 w-full">
            <ProgressBar
              value={conic.angle}
              setValue={(val) => handleSetConic(val, conic.xValue, conic.yValue)}
              min={0}
              max={360}
            />
          </div>
          <div className="bg-background-tertiary border border-border rounded-lg 
                          h-8 sm:h-9 w-16 sm:w-20 flex items-center justify-center
                          text-xs sm:text-sm font-semibold text-foreground-secondary">
            {conic.angle}°
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg mb-3 sm:mb-4">
          <Circle className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
          <h3 className="text-foreground font-semibold">Center Point</h3>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <div className="flex flex-col gap-2 w-full">
            <div className="flex justify-between text-xs sm:text-sm items-center px-1">
              <span className="text-foreground-muted">X Position</span>
              <span className="text-accent font-semibold bg-background-secondary 
                              px-2 py-1 rounded border border-border">
                {conic.xValue}%
              </span>
            </div>
            <ProgressBar
              value={conic.xValue}
              setValue={(val) => handleSetConic(conic.angle, val, conic.yValue)}
              min={0}
              max={100}
            />
          </div>

          {/* Y Position */}
          <div className="flex flex-col gap-2 w-full">
            <div className="flex justify-between text-xs sm:text-sm items-center px-1">
              <span className="text-foreground-muted">Y Position</span>
              <span className="text-accent font-semibold bg-background-secondary 
                              px-2 py-1 rounded border border-border">
                {conic.yValue}%
              </span>
            </div>
            <ProgressBar
              value={conic.yValue}
              setValue={(val) => handleSetConic(conic.angle, conic.xValue, val)}
              min={0}
              max={100}
            />
          </div>
        </div>
      </div>
    </div>
  );
}