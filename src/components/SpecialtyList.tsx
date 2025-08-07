"use client";

import { useState } from "react";

interface SpecialtyListProps {
  specialties: string[];
  truncate?: boolean;
}

export default function SpecialtyList({
  specialties,
  truncate = false,
}: SpecialtyListProps) {
  const [showAll, setShowAll] = useState<boolean>(!truncate);
  return (
    <div
      className={`flex flex-wrap ${
        truncate ? "max-w-sm gap-1.5" : "max-w-full gap-2"
      }`}
    >
      {specialties
        .slice(0, showAll ? specialties.length : 4)
        .map((specialty) => (
          <span
            key={specialty}
            className="inline-flex cursor-pointer text-left items-center px-3 py-2 rounded-lg text-xs font-medium text-primary-default bg-[#3478661a] shadow-sm border border-primary-default/20 hover:bg-primary-default/30 transition-all duration-200"
          >
            {specialty}
          </span>
        ))}
      {specialties.length > 4 && truncate && (
        <button
          className="inline-flex transition-all duration-300 cursor-pointer items-center px-3 py-2 rounded-lg text-xs font-medium bg-[#f4e5ca] text-[#bc7d06] shadow-sm border border-[#bc7d06]/20 hover:bg-[#bc7d06] hover:text-white focus:ring-2 focus:ring-[#bc7d06]/50 focus:outline-none transform hover:scale-105"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show less" : `+${specialties.length - 4} more`}
        </button>
      )}
    </div>
  );
}
