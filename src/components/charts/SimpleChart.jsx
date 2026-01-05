// src/components/charts/SimpleChart.jsx
import React, { useState } from "react";

const SimpleChart = ({ data, loading = false, period = "7d" }) => {
  // Default chart data for different periods
  const defaultData = {
    "7d": [30, 40, 35, 50, 49, 60, 70],
    "30d": [
      30, 40, 35, 50, 49, 60, 70, 65, 75, 80, 78, 85, 90, 88, 92, 95, 90, 85,
      88, 92, 95, 98, 100, 105, 110, 108, 112, 115, 120, 118,
    ],
    "90d": [
      30, 35, 40, 38, 45, 50, 55, 60, 65, 70, 68, 72, 75, 78, 80, 85, 82, 86,
      90, 95, 92, 96, 100, 105, 110, 115, 120, 118, 122, 125, 130, 135, 140,
      138, 142, 145, 150, 155, 160, 158, 162, 165, 170, 175, 180, 185, 190, 188,
      192, 195, 200, 205, 210, 215, 220, 225, 230, 235, 240, 238, 242, 245, 250,
      255, 260, 265, 270, 275, 280, 285, 290, 295, 300, 305, 310, 315, 320, 325,
      330, 335, 340, 345, 350, 355, 360, 365, 370, 375, 380, 385,
    ],
  };

  const chartData = data || defaultData[period] || defaultData["7d"];
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Calculate chart dimensions and values
  const maxValue = Math.max(...chartData);
  const minValue = Math.min(...chartData);
  const chartHeight = 200;
  const pointRadius = 4;

  // Generate points for the line
  const getPointCoordinates = (value, index) => {
    const x = (index / (chartData.length - 1)) * 100;
    const y = 100 - ((value - minValue) / (maxValue - minValue || 1)) * 100;
    return { x, y };
  };

  // Create SVG path for the line
  const createLinePath = () => {
    if (chartData.length < 2) return "";

    const points = chartData.map((value, index) => {
      const { x, y } = getPointCoordinates(value, index);
      return `${x},${y}`;
    });

    return `M ${points.join(" L ")}`;
  };

  // Create area path (for fill)
  const createAreaPath = () => {
    if (chartData.length < 2) return "";

    const linePath = createLinePath().replace("M ", "");
    const firstPoint = getPointCoordinates(chartData[0], 0);
    const lastPoint = getPointCoordinates(
      chartData[chartData.length - 1],
      chartData.length - 1
    );

    return `M ${firstPoint.x},100 L ${linePath} L ${lastPoint.x},100 Z`;
  };

  // Format tooltip value
  const formatValue = (value) => {
    return `$${value.toLocaleString()}`;
  };

  // Get period labels
  const getLabels = () => {
    const labels = [];
    const totalPoints = chartData.length;

    for (let i = 0; i < 5; i++) {
      const index = Math.floor((i / 4) * (totalPoints - 1));
      let label = "";

      if (period === "7d") {
        const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        label = days[index] || `Day ${index + 1}`;
      } else if (period === "30d") {
        label = `Week ${Math.floor(index / 7) + 1}`;
      } else {
        label = `M${Math.floor(index / 30) + 1}`;
      }

      labels.push({ label, position: (index / (totalPoints - 1)) * 100 });
    }

    return labels;
  };

  // Loading state
  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>
        <div className="flex justify-between">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"
            ></div>
          ))}
        </div>
      </div>
    );
  }

  const linePath = createLinePath();
  const areaPath = createAreaPath();
  const labels = getLabels();

  return (
    <div className="relative">
      {/* Chart Container */}
      <div className="relative h-48">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="overflow-visible"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Grid Lines */}
          <defs>
            <linearGradient
              id="chartGradient"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines */}
          {[0, 25, 50, 75, 100].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="currentColor"
              strokeOpacity="0.1"
              strokeWidth="0.5"
              strokeDasharray="2,2"
            />
          ))}

          {/* Filled Area */}
          <path
            d={areaPath}
            fill="url(#areaGradient)"
            className="transition-all duration-300"
          />

          {/* Line */}
          <path
            d={linePath}
            fill="none"
            stroke="url(#chartGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          {/* Data Points */}
          {chartData.map((value, index) => {
            const { x, y } = getPointCoordinates(value, index);
            const isHovered = hoveredIndex === index;

            return (
              <g key={index}>
                {/* Hover area (invisible but interactive) */}
                <rect
                  x={x - 3}
                  y="0"
                  width="6"
                  height="100"
                  fill="transparent"
                  onMouseEnter={() => setHoveredIndex(index)}
                  className="cursor-pointer"
                />

                {/* Data Point */}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? pointRadius * 1.5 : pointRadius}
                  fill={isHovered ? "#ffffff" : "#3b82f6"}
                  stroke={isHovered ? "#3b82f6" : "#ffffff"}
                  strokeWidth={isHovered ? "2" : "1.5"}
                  className="transition-all duration-200"
                />
              </g>
            );
          })}

          {/* Hover Tooltip Line */}
          {hoveredIndex !== null && (
            <g>
              <line
                x1={
                  getPointCoordinates(chartData[hoveredIndex], hoveredIndex).x
                }
                y1="0"
                x2={
                  getPointCoordinates(chartData[hoveredIndex], hoveredIndex).x
                }
                y2="100"
                stroke="currentColor"
                strokeOpacity="0.2"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
            </g>
          )}
        </svg>

        {/* Hover Tooltip */}
        {hoveredIndex !== null && (
          <div
            className="absolute bg-white dark:bg-gray-800 shadow-lg rounded-lg p-3 border border-gray-200 dark:border-gray-700 z-10 transition-all duration-200"
            style={{
              left: `${
                getPointCoordinates(chartData[hoveredIndex], hoveredIndex).x
              }%`,
              top: "10px",
              transform: "translateX(-50%)",
            }}
          >
            <div className="text-sm font-semibold text-gray-800 dark:text-white">
              {formatValue(chartData[hoveredIndex])}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {period === "7d"
                ? `Day ${hoveredIndex + 1}`
                : period === "30d"
                ? `Day ${hoveredIndex + 1}`
                : `Day ${hoveredIndex + 1}`}
            </div>
            <div
              className={`text-xs mt-1 ${
                chartData[hoveredIndex] >=
                (hoveredIndex > 0 ? chartData[hoveredIndex - 1] : minValue)
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              {hoveredIndex > 0
                ? chartData[hoveredIndex] >= chartData[hoveredIndex - 1]
                  ? "↑"
                  : "↓"
                : ""}
              {hoveredIndex > 0
                ? Math.abs(
                    ((chartData[hoveredIndex] - chartData[hoveredIndex - 1]) /
                      chartData[hoveredIndex - 1]) *
                      100
                  ).toFixed(1) + "%"
                : ""}
            </div>
            {/* Tooltip arrow */}
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white dark:bg-gray-800 border-r border-b border-gray-200 dark:border-gray-700 rotate-45"></div>
          </div>
        )}
      </div>

      {/* X-axis Labels */}
      <div className="flex justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 relative">
        {labels.map(({ label, position }, index) => (
          <div
            key={index}
            className="text-xs text-gray-500 dark:text-gray-400 text-center"
            style={{
              position: "absolute",
              left: `${position}%`,
              transform: "translateX(-50%)",
            }}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Chart Legend */}
      <div className="flex items-center justify-end mt-4 space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">
            Revenue
          </span>
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400">
          Max: {formatValue(maxValue)} • Min: {formatValue(minValue)}
        </div>
      </div>
    </div>
  );
};

// Prop validation
SimpleChart.defaultProps = {
  data: null,
  loading: false,
  period: "7d",
};

export default SimpleChart;
