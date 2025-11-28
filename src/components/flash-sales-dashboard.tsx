"use client";
import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import MetricCard from "./metrics";
import CustomTooltip from "./custom-tool-tips";

const FlashSalesDashboard = () => {
  const [currentSales, setCurrentSales] = useState(6000);
  const [salesPerHour, setSalesPerHour] = useState(300);
  const [totalSales, setTotalSales] = useState(53000);
  const [lastYearSales, setLastYearSales] = useState(10000);
  const [budgetedSales, setBudgetedSales] = useState(8000);
  const [peopleWatching, setPeopleWatching] = useState(1600);
  const [time, setTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState("top");

  const [salesData, setSalesData] = useState([
    { month: "Jan", current: 320, last: 250 },
    { month: "Feb", current: 280, last: 300 },
    { month: "Mar", current: 350, last: 280 },
    { month: "Apr", current: 320, last: 320 },
    { month: "May", current: 420, last: 350 },
    { month: "Jun", current: 380, last: 400 },
    { month: "Jul", current: 500, last: 380 },
    { month: "Aug", current: 380, last: 350 },
    { month: "Sep", current: 420, last: 380 },
    { month: "Oct", current: 480, last: 420 },
    { month: "Nov", current: 550, last: 480 },
    { month: "Dec", current: 520, last: 500 },
  ]);

  const [topProducts, setTopProducts] = useState([
    { name: "Product A", value: 3000, growth: "+8%" },
    { name: "Product B", value: 3500, growth: "+6%" },
    { name: "Product C", value: 4000, growth: "+10%" },
    { name: "Product D", value: 4200, growth: "+9%" },
    { name: "Product E", value: 3800, growth: "+5%" },
    { name: "Product F", value: 1500, growth: "+3%" },
  ]);

  const [bottomProducts, setBottomProducts] = useState([
    { name: "Product X", value: 800, growth: "-12%" },
    { name: "Product Y", value: 950, growth: "-8%" },
    { name: "Product Z", value: 1100, growth: "-5%" },
    { name: "Product W", value: 700, growth: "-15%" },
    { name: "Product V", value: 650, growth: "-18%" },
  ]);

  const [topStores, setTopStores] = useState([
    { name: "Store A", value: 4500, growth: "+12%" },
    { name: "Store B", value: 4200, growth: "+10%" },
    { name: "Store C", value: 3800, growth: "+8%" },
    { name: "Store D", value: 3500, growth: "+7%" },
    { name: "Store E", value: 3200, growth: "+6%" },
    { name: "Store F", value: 2800, growth: "+5%" },
  ]);

  const [bottomStores, setBottomStores] = useState([
    { name: "Store X", value: 1200, growth: "-10%" },
    { name: "Store Y", value: 1100, growth: "-12%" },
    { name: "Store Z", value: 900, growth: "-15%" },
    { name: "Store W", value: 850, growth: "-18%" },
    { name: "Store V", value: 750, growth: "-20%" },
  ]);

  const [activeProductTab, setActiveProductTab] = useState("products");
  const [activeRankingTab, setActiveRankingTab] = useState("top");

  const [forecastData, setForecastData] = useState([
    { month: "Jan", lastYear: 5000, currentYear: 8000, yoy: "+3%" },
    { month: "Feb", lastYear: 1000, currentYear: 5000, yoy: "+5%" },
    { month: "Mar", lastYear: 4000, currentYear: 6000, yoy: "-8%" },
    { month: "Apr", lastYear: 4000, currentYear: 6000, yoy: "-7%" },
    { month: "May", lastYear: 4000, currentYear: 6000, yoy: "+6%" },
    { month: "Jun", lastYear: 6000, currentYear: 7000, yoy: "+3%" },
  ]);

  const historyData = [
    {
      category: "Totals",
      subCategory: "Overall Sales",
      lastYear: "1,10,000",
      budgeted: "1,00,000",
      currentYear: "3,10,000",
      variance: "+0",
      yoy: "+10%",
    },
    {
      category: "Top Performers",
      subCategory: "Electronics",
      lastYear: "4,000",
      budgeted: "6,000",
      currentYear: "6,000",
      variance: "-400",
      yoy: "-4%",
    },
    {
      category: "",
      subCategory: "Grocery",
      lastYear: "3,000",
      budgeted: "4,000",
      currentYear: "4600",
      variance: "+3000",
      yoy: "+14%",
    },
  ];

  // Real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());

      // Update metric cards
      setCurrentSales((prev) =>
        Math.max(5500, prev + Math.floor(Math.random() * 200 - 100))
      );
      setSalesPerHour((prev) =>
        Math.max(250, prev + Math.floor(Math.random() * 60 - 30))
      );
      setTotalSales((prev) => prev + Math.floor(Math.random() * 500));
      setLastYearSales((prev) => prev + Math.floor(Math.random() * 100));
      setBudgetedSales((prev) => prev + Math.floor(Math.random() * 80));
      setPeopleWatching((prev) =>
        Math.max(1000, prev + Math.floor(Math.random() * 200 - 100))
      );

      // Update sales chart data
      setSalesData((prev) =>
        prev.map((item, idx) => ({
          ...item,
          current: Math.max(
            250,
            item.current + Math.floor(Math.random() * 60 - 30)
          ),
          last: Math.max(200, item.last + Math.floor(Math.random() * 40 - 20)),
        }))
      );

      // Update top products data
      setTopProducts((prev) =>
        prev.map((item) => ({
          ...item,
          value: Math.max(
            1000,
            item.value + Math.floor(Math.random() * 300 - 150)
          ),
        }))
      );

      // Update bottom products data
      setBottomProducts((prev) =>
        prev.map((item) => ({
          ...item,
          value: Math.max(
            500,
            item.value + Math.floor(Math.random() * 150 - 75)
          ),
        }))
      );

      // Update top stores data
      setTopStores((prev) =>
        prev.map((item) => ({
          ...item,
          value: Math.max(
            2000,
            item.value + Math.floor(Math.random() * 400 - 200)
          ),
        }))
      );

      // Update bottom stores data
      setBottomStores((prev) =>
        prev.map((item) => ({
          ...item,
          value: Math.max(
            500,
            item.value + Math.floor(Math.random() * 200 - 100)
          ),
        }))
      );

      // Update forecast data
      setForecastData((prev) =>
        prev.map((item) => ({
          ...item,
          currentYear: Math.max(
            3000,
            item.currentYear + Math.floor(Math.random() * 400 - 200)
          ),
          lastYear: Math.max(
            1000,
            item.lastYear + Math.floor(Math.random() * 200 - 100)
          ),
        }))
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getCurrentDisplayData = () => {
    if (activeProductTab === "products") {
      return activeRankingTab === "top" ? topProducts : bottomProducts;
    } else {
      return activeRankingTab === "top" ? topStores : bottomStores;
    }
  };
  const displayData = getCurrentDisplayData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <div className="flex items-center gap-4 mb-2">
            {/* <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg p-3 shadow-lg">
              <svg
                className="w-10 h-10 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
              </svg>
            </div> */}
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Flash Sales Report
              </h1>
              <p className="text-blue-300 text-lg">Dashboard</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          {/* People Watching */}
          <div className="flex items-center gap-3 bg-blue-900/40 rounded-lg px-5 py-3 border border-blue-700/30">
            <div className="flex items-center gap-2">
              <div className="relative">
                <svg
                  className="w-6 h-6 text-blue-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                </svg>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <span className="text-blue-200 text-sm font-medium">
                People Watching
              </span>
            </div>
            <div className="text-2xl font-bold text-white">
              {peopleWatching.toLocaleString()}
            </div>
          </div>

          {/* Time Display */}
          <div className="text-right bg-blue-900/30 rounded-lg p-4 border border-blue-700/30">
            <div className="text-sm text-blue-200 font-medium">
              {time.toLocaleDateString("en-US", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
            <div className="text-lg text-white font-semibold">
              {time.toLocaleTimeString()}
            </div>
            <div className="text-xs text-blue-300 mt-1">Live Updates</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-8">
        <select className="bg-blue-900/50 border border-blue-700/50 rounded-lg px-6 py-3 text-white font-medium hover:bg-blue-800/50 transition-colors cursor-pointer">
          <option>Area</option>
        </select>
        <select className="bg-blue-900/50 border border-blue-700/50 rounded-lg px-6 py-3 text-white font-medium hover:bg-blue-800/50 transition-colors cursor-pointer">
          <option>Division</option>
        </select>
        <select className="bg-blue-900/50 border border-blue-700/50 rounded-lg px-6 py-3 text-white font-medium hover:bg-blue-800/50 transition-colors cursor-pointer">
          <option>Store</option>
        </select>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-5 gap-4 mb-8">
        <MetricCard
          title="Current Sales"
          value={`$${currentSales.toLocaleString()}`}
          change="+6%"
        />
        <MetricCard
          title="Sales / Hour"
          value={`$${salesPerHour}`}
          change="-5%"
          isNegative
        />
        <MetricCard
          title="Total Sales"
          value={`$${totalSales.toLocaleString()}`}
          change="+55%"
        />
        <MetricCard
          title="Last Year Sales"
          value={`$${lastYearSales.toLocaleString()}`}
          change="-15%"
          isNegative
        />
        <MetricCard
          title="Budgeted Sales"
          value={`$${budgetedSales.toLocaleString()}`}
          change="+10%"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Sales Overview - Area Chart Style */}
        <div className="col-span-2 bg-gradient-to-br from-blue-900/40 to-blue-950/60 rounded-xl p-6 border border-blue-700/30 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Sales Overview</h2>
            <select className="bg-blue-900/60 border border-blue-700/50 rounded-lg px-4 py-2 text-sm font-medium">
              <option>Per Hour</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={salesData}>
              <defs>
                <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorLast" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1e3a8a"
                opacity={0.2}
              />
              <XAxis
                dataKey="month"
                stroke="#93c5fd"
                tick={{ fill: "#93c5fd", fontSize: 12 }}
              />
              <YAxis
                stroke="#93c5fd"
                tick={{ fill: "#93c5fd", fontSize: 12 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="current"
                stroke="#3b82f6"
                strokeWidth={4}
                fill="url(#colorCurrent)"
                fillOpacity={1}
                name="Current Year"
                dot={{ fill: "#3b82f6", r: 5 }}
                activeDot={{ r: 7 }}
              />
              <Line
                type="monotone"
                dataKey="last"
                stroke="#60a5fa"
                strokeWidth={3}
                fill="url(#colorLast)"
                fillOpacity={1}
                name="Last Year"
                dot={{ fill: "#60a5fa", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-6 mt-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
              <span className="text-sm text-blue-200">Current Year</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-blue-400"></div>
              <span className="text-sm text-blue-200">Last Year</span>
            </div>
          </div>
        </div>

        {/* Top/Bottom Products & Stores */}
        <div className="bg-gradient-to-br from-blue-900/40 to-blue-950/60 rounded-xl p-6 border border-blue-700/30 shadow-xl">
          <h2 className="text-xl font-bold mb-4">Top/Bottom Products</h2>

          {/* Product/Store Tabs */}
          <div className="flex gap-2 mb-3">
            <button
              onClick={() => setActiveProductTab("products")}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                activeProductTab === "products"
                  ? "bg-blue-700/50 border border-blue-600 text-white"
                  : "bg-transparent text-blue-300 hover:bg-blue-800/30"
              }`}
            >
              Top 6 Products
            </button>
            <button
              onClick={() => setActiveProductTab("stores")}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                activeProductTab === "stores"
                  ? "bg-blue-700/50 border border-blue-600 text-white"
                  : "bg-transparent text-blue-300 hover:bg-blue-800/30"
              }`}
            >
              Top 6 Stores
            </button>
          </div>

          {/* Top/Bottom Ranking Tabs */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setActiveRankingTab("top")}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeRankingTab === "top"
                  ? "bg-green-600/50 text-white"
                  : "bg-transparent text-blue-300 hover:bg-blue-800/30"
              }`}
            >
              Top Performers
            </button>
            <button
              onClick={() => setActiveRankingTab("bottom")}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeRankingTab === "bottom"
                  ? "bg-red-600/50 text-white"
                  : "bg-transparent text-blue-300 hover:bg-blue-800/30"
              }`}
            >
              Bottom Performers
            </button>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={displayData}
              key={`${activeProductTab}-${activeRankingTab}`}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1e3a8a"
                opacity={0.2}
              />
              <XAxis
                dataKey="name"
                stroke="#93c5fd"
                tick={{ fill: "#93c5fd", fontSize: 10 }}
              />
              <YAxis
                stroke="#93c5fd"
                tick={{ fill: "#93c5fd", fontSize: 12 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {displayData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={activeRankingTab === "top" ? "#10b981" : "#ef4444"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Forecast and Target Row */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Sales Forecast */}
        <div className="col-span-2 bg-gradient-to-br from-blue-900/40 to-blue-950/60 rounded-xl p-6 border border-blue-700/30 shadow-xl">
          <h2 className="text-xl font-bold mb-6">Sales Forecast</h2>
          <table className="w-full">
            <thead>
              <tr className="text-blue-300 text-sm border-b border-blue-800/50">
                <th className="text-left pb-4 font-semibold">Month</th>
                <th className="text-right pb-4 font-semibold">Last Year ($)</th>
                <th className="text-right pb-4 font-semibold">
                  Current Year ($)
                </th>
                <th className="text-right pb-4 font-semibold">YoY%</th>
              </tr>
            </thead>
            <tbody>
              {forecastData.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-blue-800/20 hover:bg-blue-800/20 transition-colors"
                >
                  <td className="py-4 font-medium">{row.month}</td>
                  <td className="text-right">
                    {row.lastYear.toLocaleString()}
                  </td>
                  <td className="text-right font-semibold">
                    {row.currentYear.toLocaleString()}
                  </td>
                  <td
                    className={`text-right font-semibold ${
                      row.yoy.startsWith("-")
                        ? "text-red-400"
                        : "text-green-400"
                    }`}
                  >
                    {row.yoy}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Target Gauge */}
        <div className="bg-gradient-to-br from-blue-900/40 to-blue-950/60 rounded-xl p-6 border border-blue-700/30 shadow-xl flex flex-col items-center justify-center">
          <div className="relative w-52 h-52 mb-6">
            <svg viewBox="0 0 200 200" className="transform -rotate-90">
              <circle
                cx="100"
                cy="100"
                r="70"
                fill="none"
                stroke="#1e3a8a"
                strokeWidth="24"
              />
              <circle
                cx="100"
                cy="100"
                r="70"
                fill="none"
                stroke="#10b981"
                strokeWidth="24"
                strokeDasharray="439.82"
                strokeDashoffset="132"
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-5xl font-bold text-green-400">+48%</div>
              <div className="text-sm text-blue-300 mt-2">Total Sales</div>
            </div>
          </div>
          <div className="flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-900 border-2 border-blue-700"></div>
              <span className="text-blue-200">Target</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-blue-200">Sales</span>
            </div>
          </div>
        </div>
      </div>

      {/* History Metrics */}
      <div className="bg-gradient-to-br from-blue-900/40 to-blue-950/60 rounded-xl p-6 border border-blue-700/30 shadow-xl">
        <h2 className="text-xl font-bold mb-6">History Metrics</h2>
        <table className="w-full">
          <thead>
            <tr className="text-blue-300 text-sm border-b border-blue-800/50">
              <th className="text-left pb-4 font-semibold">Category</th>
              <th className="text-left pb-4 font-semibold">Sub-Category</th>
              <th className="text-right pb-4 font-semibold">Last Year ($)</th>
              <th className="text-right pb-4 font-semibold">Budgeted ($)</th>
              <th className="text-right pb-4 font-semibold">
                Current Year ($)
              </th>
              <th className="text-right pb-4 font-semibold">Variance</th>
              <th className="text-right pb-4 font-semibold">YoY %</th>
            </tr>
          </thead>
          <tbody>
            {historyData.map((row, i) => (
              <tr
                key={i}
                className="border-b border-blue-800/20 hover:bg-blue-800/20 transition-colors"
              >
                <td className="py-4 font-medium">{row.category}</td>
                <td className="font-medium">{row.subCategory}</td>
                <td className="text-right">{row.lastYear}</td>
                <td className="text-right">{row.budgeted}</td>
                <td className="text-right font-semibold">{row.currentYear}</td>
                <td
                  className={`text-right font-semibold ${
                    row.variance.startsWith("-")
                      ? "text-red-400"
                      : "text-green-400"
                  }`}
                >
                  {row.variance}
                </td>
                <td
                  className={`text-right font-semibold ${
                    row.yoy.startsWith("-") ? "text-red-400" : "text-green-400"
                  }`}
                >
                  {row.yoy}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FlashSalesDashboard;
