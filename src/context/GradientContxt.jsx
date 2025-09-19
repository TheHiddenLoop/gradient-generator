import { createContext, useContext, useEffect, useState } from "react";
import { getRandomHex } from "../functions/getRandomHex";

const GradientContext = createContext();

export function GradientProvider({ children }) {
    const [cards, setCards] = useState([
        { id: 1, color: "#FF0080", position: 0 },
        { id: 2, color: "#7928CA", position: 100 },
    ]);

    const [activeType, setActiveType] = useState("Linear");

    const [angle, setAngle] = useState(90);
    const [radiacl, setRadical] = useState({
        xValue: 50,
        yValue: 50
    });
    const [conic, setConic] = useState({
        angle: 90,
        xValue: 50,
        yValue: 50,
    });

    const handleSetConic = (angle, xValue, yValue) => {
        setConic({ angle, xValue, yValue });
    };

    const handleSetAngle = (newAngle) => {
        setAngle(newAngle);
    };

    const handleSetRadical = (xValue, yValue) => {
        setRadical({ xValue, yValue });
    };

    const handlePickColor = async (id) => {
        if (!window.EyeDropper) {
            alert("Your browser does not support EyeDropper API 😢");
            return;
        }

        try {
            const eyeDropper = new window.EyeDropper();
            const result = await eyeDropper.open();

            setCards((prev) =>
                prev.map((card) =>
                    card.id === id ? { ...card, color: result.sRGBHex } : card
                )
            );
        } catch (err) {
            console.error("Color picking cancelled or failed:", err);
        }
    };

    const handleAddCard = () => {
        setCards((prev) => [
            ...prev,
            { id: prev.length + 1, color: getRandomHex(), position: 50 },
        ]);
    };

    const handleDelete = (id) => {
        setCards((prev) => {
            const filtered = prev.filter((e) => e.id !== id);
            return filtered.map((e, index) => ({
                ...e,
                id: index + 1,
            }));
        });
    };

    const handleRandomizeColor = (id) => {
        setCards((prev) =>
            prev.map((card) =>
                card.id === id ? { ...card, color: getRandomHex() } : card
            )
        );
    };

    const handleSetColor = (id, color) => {
        setCards((prev) =>
            prev.map((card) => (card.id === id ? { ...card, color } : card))
        );
    };


    const handleSetPosition = (id, position) => {
        setCards((prev) =>
            prev.map((card) =>
                card.id === id ? { ...card, position } : card
            )
        );
    };

    const [darkMode, setDarkMode] = useState(() => {
        if (localStorage.getItem("theme")) {
            return localStorage.getItem("theme") === "dark";
        }
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            document.documentElement.classList.remove("light");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            document.documentElement.classList.add("light");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);


    const toggleDarkMode = () => setDarkMode((prev) => !prev);

    return (
        <GradientContext.Provider
            value={{
                cards,
                handleAddCard,
                handleDelete,
                handlePickColor,
                handleRandomizeColor,
                handleSetColor,
                handleSetPosition,
                angle,
                conic,
                radiacl,
                handleSetAngle,
                handleSetConic,
                handleSetRadical,
                setActiveType,
                activeType,
                darkMode,
                toggleDarkMode
            }}
        >
            {children}
        </GradientContext.Provider>
    );
}

export function useGradient() {
    return useContext(GradientContext);
}
