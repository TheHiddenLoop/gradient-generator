import React from "react";
import ProgressBar from "./progressbar/ProgressBar";
import { Circle } from "lucide-react";
import { useGradient } from "../context/GradientContxt";

export default function Radial() {
  const { radiacl, handleSetRadical } = useGradient();

  return (
    <div className="my-4 sm:my-6 lg:my-8">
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
              {radiacl.xValue}%
            </span>
          </div>
          <ProgressBar
            value={radiacl.xValue}
            setValue={(val) => handleSetRadical(val, radiacl.yValue)}
            min={0}
            max={100}
          />
        </div>

        <div className="flex flex-col gap-2 w-full">
          <div className="flex justify-between text-xs sm:text-sm items-center px-1">
            <span className="text-foreground-muted">Y Position</span>
            <span className="text-accent font-semibold bg-background-secondary 
                            px-2 py-1 rounded border border-border">
              {radiacl.yValue}%
            </span>
          </div>
          <ProgressBar
            value={radiacl.yValue}
            setValue={(val) => handleSetRadical(radiacl.xValue, val)}
            min={0}
            max={100}
          />
        </div>
      </div>
    </div>
  );
}