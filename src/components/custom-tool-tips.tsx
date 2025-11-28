"use client";
import { FC } from "react";

interface PayloadItem {
  name: string;
  value: string | number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: PayloadItem[];
}

const CustomTooltip: FC<CustomTooltipProps> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-blue-950 border border-blue-700 rounded-lg p-3 shadow-xl">
        {payload.map((entry, index) => (
          <div key={index} className="text-sm">
            <span style={{ color: entry.color }}>{entry.name}: </span>
            <span className="text-white font-semibold">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default CustomTooltip;
