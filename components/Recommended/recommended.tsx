"use client";

import { recommendedList } from "./recommended-list";
import RecommendedItem from "./recommended-item";
import { useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const Recommended = () => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollRight = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const firstChild = container.firstChild as HTMLElement | null;
      if (!firstChild) return;

      const itemWidth = firstChild.clientWidth;
      const gap = 32; // gap-8 in Tailwind (8 * 4px)
      const scrollAmount = itemWidth + gap;

      if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 1) {
        // at the end → go back to start
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  const scrollLeft = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const firstChild = container.firstChild as HTMLElement | null;
      if (!firstChild) return;

      const itemWidth = firstChild.clientWidth;
      const gap = 32;
      const scrollAmount = itemWidth + gap;

      if (container.scrollLeft <= 0) {
        // at the start → go to end
        container.scrollTo({ left: container.scrollWidth, behavior: "smooth" });
      } else {
        container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <>
      {/* HEADER */}
      <div className="bg-black w-full h-auto px-6 md:px-20 py-12 flex items-center justify-between">
        {/* Title + Gear Icon */}
        <div className="flex items-center gap-4">
          <h1 className="text-white text-4xl font-bold">Recommended</h1>
          <button className="text-white text-2xl hover:text-gray-400">
            <i className="fa-solid fa-gear"></i>
          </button>
        </div>

        {/* Arrow Buttons */}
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
      <div className="bg-black w-full h-auto px-6 md:px-20 pb-20">
        <div
          ref={sliderRef}
          className="flex gap-8 overflow-x-auto scrollbar-hide pt-4 scroll-smooth"
        >
          {recommendedList.map((item) => (
            <RecommendedItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Recommended;
