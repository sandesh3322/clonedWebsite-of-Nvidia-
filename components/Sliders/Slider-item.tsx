"use client";

import React from "react";
import { SliderItemType } from "./Slider";

interface Props {
  item: SliderItemType;
}

const SliderItem: React.FC<Props> = ({ item }) => {
  return (
    <div className="bg-amber-50 text-black p-4  border border-gray-300 shadow-xl shrink-0  w-[30%] md:w-[30%]  flex flex-col">
      {item.image && (
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-40 object-cover  mb-4 "
        />
      )}
      {item.title && <h3 className="font-semibold text-lg mb-4">{item.title}</h3>}
      {item.subtitle && <p className="text-sm font-semibold  text-black-300 mb-4">{item.subtitle}</p>}
      {item.description && <p className="text-xs text-black-400 mt-1">{item.description}</p>}
    </div>
  );
};

export default SliderItem;
