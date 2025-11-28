"use client";
import React from "react";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  isNegative?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  isNegative,
}) => (
  <div className="bg-gradient-to-br from-blue-800/30 to-blue-900/50 rounded-xl p-5 border border-blue-700/30 shadow-lg">
    <div className="text-blue-300 text-xs mb-2 font-medium">{title}</div>
    <div className="text-white text-3xl font-bold mb-1">{value}</div>
    <div
      className={`text-sm font-semibold ${
        isNegative ? "text-red-400" : "text-green-400"
      }`}
    >
      {change}
    </div>
  </div>
);

export default MetricCard;
