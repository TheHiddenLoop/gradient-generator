import { Github, Maximize2, Moon, Sun } from "lucide-react";
import color from "../assets/colors.png";
import { useState } from "react";
import { useGradient } from "../context/GradientContxt";

export default function Navbar() {

  const [isFullScreen, setIsFullScreen] = useState(false);
  const {toggleDarkMode, darkMode} =useGradient();  

  const toggleFullScreen = () => {
    if (!isFullScreen) {
      const elem = document.documentElement;
      if (elem.requestFullscreen) {
        elem.requestFullscreen();
      } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen();
      } else if (elem.msRequestFullscreen) {
        elem.msRequestFullscreen();
      }
      setIsFullScreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
      setIsFullScreen(false);
    }
  };

  return (
    <nav className="py-3 sm:py-4 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 2xl:px-24 
                    flex items-center justify-between bg-background-secondary 
                    border-b border-border backdrop-blur-md 
                    fixed w-full top-0 z-50 shadow-premium">

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="bg-gradient-primary h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 
                        rounded-xl flex justify-center items-center shadow-glow 
                        hover:shadow-glow-accent transition-all duration-300 hover:scale-105">
          <img
            src={color}
            alt="logo"
            className="h-5 w-5 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
          />
        </div>
        <div className="flex flex-col sm:block">
          <p className="text-foreground text-lg sm:text-xl md:text-2xl lg:text-3xl 
                        font-extrabold tracking-wide leading-tight">
            Opulen<span className="text-accent">X</span>
          </p>
          <span className="text-foreground-muted text-xs sm:hidden">
            Gradient Generator
          </span>
        </div>
      </div>

      <div className="flex gap-2 sm:gap-3">
        <div onClick={toggleFullScreen} className="bg-background-tertiary hover:bg-gradient-primary 
                        border border-border hover:border-accent 
                        transition-all duration-300 p-2 sm:p-2.5 lg:p-3
                        rounded-xl cursor-pointer shadow-md hover:shadow-glow 
                        group hover:scale-110 active:scale-95">
          <Maximize2
            className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 
                       text-foreground-muted group-hover:text-foreground 
                       transition-colors duration-300"
          />
        </div>

        <div onClick={toggleDarkMode} className="bg-background-tertiary hover:bg-gradient-primary 
                        border border-border hover:border-accent 
                        transition-all duration-300 p-2 sm:p-2.5 lg:p-3
                        rounded-xl cursor-pointer shadow-md hover:shadow-glow 
                        group hover:scale-110 active:scale-95">
          {darkMode?
          <Sun
            className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 
                       text-foreground-muted group-hover:text-foreground 
                       transition-colors duration-300"
          />
          :
          <Moon
            className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 
                       text-foreground-muted group-hover:text-foreground 
                       transition-colors duration-300"
          />}
        </div>

        <a href="https://github.com/TheHiddenLoop" target="_blank" className="bg-background-tertiary hover:bg-gradient-primary 
                        border border-border hover:border-accent 
                        transition-all duration-300 p-2 sm:p-2.5 lg:p-3
                        rounded-xl cursor-pointer shadow-md hover:shadow-glow 
                        group hover:scale-110 active:scale-95">
          <Github
            className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 
                       text-foreground-muted group-hover:text-foreground 
                       transition-colors duration-300"
          />
        </a>
      </div>
    </nav>
  );
}
