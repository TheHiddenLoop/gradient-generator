import { useEffect, useState, useMemo, useRef } from "react";
import { useGradient } from "../context/GradientContxt";
import { Code, Copy, CheckCircle2, Download, Share, Share2 } from "lucide-react";
import html2canvas from "html2canvas";

export default function Preview() {
  const { cards, angle, activeType, conic, radiacl } = useGradient();
  const [color, setColor] = useState("");
  const [copied, setCopied] = useState(false);
  const divRef = useRef();

  const colorsWithPositions = useMemo(() =>
    cards.map(card => `${card.color} ${card.position}%`).join(", "),
    [cards]
  );

  const downloadDiv = async () => {
    if (divRef.current) {
      const canvas = await html2canvas(divRef.current);
      const dataURL = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = dataURL;
      link.download = "div-image.png";
      link.click();
    }
  };

  useEffect(() => {
    if (activeType === "Linear") {
      setColor(`linear-gradient(${angle}deg, ${colorsWithPositions})`);
    } else if (activeType === "Radial") {
      setColor(`radial-gradient(circle at ${radiacl.xValue}% ${radiacl.yValue}%, ${colorsWithPositions})`);
    } else if (activeType === "Conic") {
      setColor(`conic-gradient(from ${conic.angle}deg at ${conic.xValue}% ${conic.yValue}%, ${colorsWithPositions})`);
    }
  }, [angle, conic, radiacl, colorsWithPositions, activeType]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`background: ${color};`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "OpulenX",
          text: "Check out gradient generate page!",
          url: window.location.href,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };


  const hoverRef = useRef(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const node = hoverRef.current;
    if (!node) return;

    const handleMouseEnter = () => setHover(true);
    const handleMouseLeave = () => setHover(false);

    node.addEventListener("mouseenter", handleMouseEnter);
    node.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      node.removeEventListener("mouseenter", handleMouseEnter);
      node.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);


  return (
    <div className='bg-background-secondary border border-border p-4 sm:p-6 lg:p-8 w-full rounded-2xl shadow-premium backdrop-blur-sm min-h-[600px] lg:min-h-[700px] xl:min-h-[80vh]'>
      <div className="mb-6 sm:mb-8">
        <h2 className='text-xl sm:text-2xl lg:text-3xl text-foreground font-bold mb-2'>
          Preview
        </h2>
        <p className='text-foreground-muted text-sm sm:text-base'>
          See your gradient in action
        </p>
      </div>

      <div ref={hoverRef} className="bg-background-tertiary border border-border-light relative rounded-2xl p-3 sm:p-4 lg:p-6 mb-6 sm:mb-8">
        <div

          ref={divRef}
          style={{ background: color }}
          className='h-48 sm:h-64 md:h-80 lg:h-96 xl:h-[400px] w-full rounded-xl shadow-inner border border-border-light 
                     transition-all duration-500 ease-in-out hover:shadow-glow'
        ></div>

        {hover && <div className="flex gap-2 absolute top-10 right-10">
          <button onClick={downloadDiv} className="bg-background-tertiary p-3 rounded-full shadow-md">
            <Download className="w-5 h-5 text-foreground" />
          </button>

          <button onClick={handleShare} className="bg-background-tertiary p-3 rounded-full shadow-md">
            <Share2 className="w-5 h-5 text-foreground" />
          </button>
        </div>}


      </div>

      <div className="bg-background-tertiary border border-border-light rounded-2xl p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <Code className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-foreground">
              CSS Code
            </h3>
          </div>

          <button
            onClick={handleCopy}
            className={`group flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg font-semibold 
                       text-xs sm:text-sm transition-all duration-300 ease-in-out
                       ${copied
                ? 'bg-success text-foreground'
                : 'bg-secondary text-foreground hover:bg-hover hover:scale-105'
              } 
                       focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-2 focus:ring-offset-background-tertiary`}
          >
            {copied ? (
              <>
                <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform duration-200" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-background border border-border-light rounded-lg p-3 sm:p-4 overflow-hidden">
          <pre className="text-xs sm:text-sm text-foreground-secondary font-mono overflow-x-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-background">
            <code className="block whitespace-pre-wrap break-all">
              background: {color || 'linear-gradient(0deg, #000000 0%, #ffffff 100%)'};
            </code>
          </pre>
        </div>

        <div className="mt-4 p-3 bg-background rounded-lg border border-border-light">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-xs sm:text-sm text-foreground-muted">
            <span>Type: <span className="text-foreground font-semibold">{activeType}</span></span>
            <span className="hidden sm:inline">•</span>
            <span>Colors: <span className="text-foreground font-semibold">{cards.length}</span></span>
            <span className="hidden sm:inline">•</span>
            <span>Format: <span className="text-foreground font-semibold">CSS3</span></span>
          </div>
        </div>

      </div>
    </div>
  );
}