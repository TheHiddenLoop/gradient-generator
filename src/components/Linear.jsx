import { SlidersVertical } from "lucide-react";
import ProgressBar from "./progressbar/ProgressBar";
import { useGradient } from "../context/GradientContxt";

export default function Linear() {
  const { angle, handleSetAngle } = useGradient();

  return (
    <div className="my-4 sm:my-6 lg:my-8">
      <div className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg mb-3 sm:mb-4">
        <SlidersVertical className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
        <h3 className="text-foreground font-semibold">Angle</h3>
      </div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
        <div className="flex-1 w-full">
          <ProgressBar
            value={angle}
            setValue={(val) => handleSetAngle(val)}
            min={0}
            max={360}
          />
        </div>
        <div className="bg-background-tertiary border border-border rounded-lg 
                        h-8 sm:h-9 w-16 sm:w-20 flex items-center justify-center
                        text-xs sm:text-sm font-semibold text-foreground-secondary">
          {angle}°
        </div>
      </div>
    </div>
  );
}