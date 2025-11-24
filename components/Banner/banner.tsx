"use client";
import { useEffect, useState } from "react";
import { banners } from "./banner-list";

const Banner = () => {
  const n = banners.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const intervalTime = 5000; // 3 seconds per banner
    const stepTime = 30;
    let step = 100 / (intervalTime / stepTime);
    let localProgress = 0;

    const progressInterval = setInterval(() => {
      localProgress += step;
      if (localProgress >= 100) localProgress = 100;
      setProgress(localProgress);
    }, stepTime);

    const bannerInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % n);
      localProgress = 0;
      setProgress(0);
    }, intervalTime);

    return () => {
      clearInterval(bannerInterval);
      clearInterval(progressInterval);
    };
  }, [n]);

  const handleBarClick = (index: number) => {
    setCurrentIndex(index);
    setProgress(0); // reset progress on manual click
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Banner Images */}
      {banners.map((banner, index) => (
        <img
          key={banner.id}
          src={banner.image}
          alt={banner.title}
          className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Floating Overlay */}
      {banners.map((banner, index) => (
        <div
          key={banner.id + "-overlay"}
          className={`absolute top-12 sm:top-16 md:top-20 lg:top-24 left-4 sm:left-6 md:left-12 lg:left-16 w-[90%] sm:w-[70%] md:w-[50%] lg:w-[40%] p-4 sm:p-6 md:p-8 lg:p-12 transition-opacity duration-1000  ${banner.overlayColor} ${banner.textColor} `}
          style={{ opacity: index === currentIndex ? 1 : 0 }}
        >
          <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
            {banner.title}
          </h2>
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl mt-2">
            {banner.subtitle}
          </h3>
          <p className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl mt-1">
            {banner.description}
          </p>

          {banner.buttonText && (
            <button className="mt-4 px-6 py-2 sm:px-8 sm:py-3 md:px-10 md:py-4 w-auto bg-green-500 text-black font-semibold transition-transform duration-200 hover:scale-105">
              {banner.buttonText}
            </button>
          )}
        </div>
      ))}

      {/* Progress Bars with Titles/Subtitles as clickable buttons */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-[90%] flex justify-between gap-4">
        {banners.map((banner, index) => (
          <button
            key={index}
            className="flex flex-col items-center w-full focus:outline-none"
            onClick={() => handleBarClick(index)}
          >
            {/* Progress bar container */}
            <div className="h-1 w-[90%]  overflow-hidden bg-gray-300 relative">
              {/* Progress fill */}
              <div
                className="h-full bg-green-500 transition-all duration-50"
                style={{
                  width:
                    index < currentIndex
                      ? "100%"
                      : index === currentIndex
                      ? `${progress}%`
                      : "0%",
                }}
              ></div>
            </div>

            {/* Title/Subtext below the bar */}
            <div
              className={`text-center mt-2 transition-colors duration-300 ${
                index === currentIndex ? banner.textColor : "text-gray-500"
              }`}
            >
              <h4 className="text-sm sm:text-base md:text-lg font-bold">
                {banner.title}
              </h4>
              <p className="text-xs sm:text-sm md:text-base">{banner.subtitle}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Banner;
