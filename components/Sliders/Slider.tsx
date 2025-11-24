"use client";

import { useRef, useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import SliderItem from "./Slider-item";

export interface SliderItemType {
  id: number;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
}

export interface SliderProps {
  sliderTitle: string;
  sliderSubtitle?: string;
  sliderDescription?: string;
  items: SliderItemType[];
}

const Slider: React.FC<SliderProps> = ({
  sliderTitle,
  sliderSubtitle,
  sliderDescription,
  items,
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [scrollProgressPx, setScrollProgressPx] = useState(0);
  const [thumbWidth, setThumbWidth] = useState(48);
  const [trackWidth, setTrackWidth] = useState(0);

  const scrollRight = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const firstChild = container.firstChild as HTMLElement | null;
    if (!firstChild) return;

    const itemWidth = firstChild.clientWidth;
    const gap = 32;
    const scrollAmount = itemWidth + gap;

    if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 1) {
      container.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const scrollLeft = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const firstChild = container.firstChild as HTMLElement | null;
    if (!firstChild) return;

    const itemWidth = firstChild.clientWidth;
    const gap = 32;
    const scrollAmount = itemWidth + gap;

    if (container.scrollLeft <= 0) {
      container.scrollTo({ left: container.scrollWidth, behavior: "smooth" });
    } else {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    }
  };

  // Update progress bar position
  useEffect(() => {
    const container = sliderRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (!trackWidth) return;
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      const progressPx = (container.scrollLeft / maxScrollLeft) * (trackWidth - thumbWidth);
      setScrollProgressPx(progressPx);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [trackWidth, thumbWidth]);

  // Calculate track width & thumb width based on first item
  useEffect(() => {
    const updateSizes = () => {
      const track = document.getElementById("slider-progress-track");
      const container = sliderRef.current;
      if (!track || !container) return;

      setTrackWidth(track.clientWidth);

      const firstChild = container.firstChild as HTMLElement | null;
      if (firstChild) {
        const itemWidth = firstChild.clientWidth;
        setThumbWidth(itemWidth * 0.5); // Thumb = 1.5 items
      }
    };

    updateSizes();
    window.addEventListener("resize", updateSizes);
    return () => window.removeEventListener("resize", updateSizes);
  }, []);

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col">
      {/* HEADER */}
      <div className="bg-amber-50 w-full px-6 md:px-20 py-8 flex items-center justify-between">
        <h1 className="text-black text-4xl font-bold">{sliderTitle}</h1>
        <div className="flex gap-4">
          <button
            onClick={scrollLeft}
            className="bg-green-500 p-3 hover:bg-green-600 text-black"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={scrollRight}
            className="bg-green-500 p-3 hover:bg-green-600 text-black"
          >
            <FaArrowRight />
          </button>
        </div>
      </div>

      {/* LIST SECTION */}
      <div className="bg-amber-50 w-full flex-1 pl-6 md:pl-20 pb-8">
        <div
          ref={sliderRef}
          className="flex gap-8 h-full overflow-x-auto scrollbar-hide scroll-smooth -ml-6 md:-ml-20"
        >
          {/* FIRST SPECIAL CARD */}
          <div className="bg-amber-50 text-black shrink-0 w-[40%] flex flex-col py-4 pl-20">
            {sliderSubtitle && (
              <h2 className="text-3xl font-semibold mb-2">{sliderSubtitle}</h2>
            )}
            {sliderDescription && (
              <p className="text-xl">{sliderDescription}</p>
            )}
          </div>

          {/* REMAINING ITEMS */}
          {items.map((item) => (
            <SliderItem key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* PROGRESS BAR */}
      <div className="h-8 flex items-center px-6 md:px-20 bg-amber-50">
        <div
          id="slider-progress-track"
          className="bg-gray-300 h-2 w-full  relative"
        >
          <div
            className="bg-green-500 h-2  absolute top-0 transition-left duration-200"
            style={{ left: `${scrollProgressPx}px`, width: `${thumbWidth}px` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
