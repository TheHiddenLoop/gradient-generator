import { Box, Palette, Plus } from "lucide-react";
import React, { useState } from "react";
import Button from "./buttons/Button";
import Linear from "./Linear";
import Radial from "./Radial";
import Conic from "./Conic";
import ColorPallet from "./ColorPallet";
import { useGradient } from "../context/GradientContxt";

export default function GradientControls() {
    const { activeType, setActiveType } = useGradient();
    const { cards, handleAddCard } = useGradient();

    return (
        <div className="bg-background-secondary border border-border rounded-2xl p-4 sm:p-6 lg:p-8 w-full shadow-premium backdrop-blur-sm">
            <div className="mb-6 sm:mb-8">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-2">
                    Gradient Controls
                </h1>
                <p className="text-foreground-muted text-sm sm:text-base">
                    Customize your gradient settings
                </p>
            </div>

            <div className="mb-6 sm:mb-8">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <Box className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
                    <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-foreground">
                        Gradient Type
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
                    {["Linear", "Radial", "Conic"].map((type) => (
                        <Button
                            key={type}
                            name={type}
                            active={activeType === type}
                            onClick={() => setActiveType(type)}
                        />
                    ))}
                </div>
            </div>

            <div className="mb-6 sm:mb-8">
                <div className="bg-background-tertiary border border-border-light rounded-xl p-3 sm:p-4 lg:p-6">
                    {activeType === "Linear" && <Linear />}
                    {activeType === "Radial" && <Radial />}
                    {activeType === "Conic" && <Conic />}
                </div>
            </div>

            <div className="mb-6 sm:mb-8">
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <Palette className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
                    <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-foreground">
                        Color Stops
                    </h2>
                </div>

                <div className="bg-background-tertiary border border-border-light rounded-xl p-3 sm:p-4 lg:p-6">
                    <ColorPallet cards={cards} />
                </div>
            </div>

            <button
                onClick={handleAddCard}
                className="group flex items-center justify-center gap-2 sm:gap-3 rounded-xl font-bold border-none 
                          h-12 sm:h-14 lg:h-16 w-full transition-all duration-300 ease-in-out
                          bg-gradient-primary text-foreground hover:bg-gradient-hover 
                          hover:scale-[1.02] hover:shadow-glow active:scale-[0.98]
                          focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-2 focus:ring-offset-background"
            >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-90 transition-transform duration-300" />
                <span className="text-sm sm:text-base lg:text-lg">Add Color Stop</span>
            </button>
        </div>
    );
}