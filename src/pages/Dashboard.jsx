import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Droplets, 
  Thermometer, 
  Wind, 
  Power, 
  CloudSun, 
  AlertTriangle,
  RefreshCw,
  TrendingUp
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import axios from "axios";
import { cn } from "../lib/utils";

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const CHANNEL_ID = "123456"; // Replace with real ID
  const READ_API_KEY = "YOUR_API_KEY"; // Replace with real key

  const fetchData = async () => {
    setLoading(true);
    try {
      // For demo purposes, if no real ID/Key, generate mock data
      if (CHANNEL_ID === "123456") {
        const mockData = Array.from({ length: 10 }).map((_, i) => ({
          created_at: new Date(Date.now() - (9 - i) * 3600000).toISOString(),
          field1: (40 + Math.random() * 20).toFixed(1), // Moisture
          field2: (25 + Math.random() * 10).toFixed(1), // Temp
          field3: (60 + Math.random() * 15).toFixed(1), // Humidity
          field4: Math.random() > 0.5 ? "1" : "0", // Motor
        }));
        setData(mockData);
      } else {
        const res = await axios.get(`https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds.json?api_key=${READ_API_KEY}&results=10`);
        setData(res.data.feeds);
      }
      setLastUpdate(new Date());
      setError(null);
    } catch (err) {
      setError("Failed to fetch sensor data. Please check your ThingSpeak configuration.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000); // Update every 30s
    return () => clearInterval(interval);
  }, []);

  const latest = data[data.length - 1] || {};
  const motorOn = latest.field4 === "1";

  const stats = [
    {
      label: "Soil Moisture",
      value: `${latest.field1 || 0}%`,
      icon: Droplets,
      color: "text-blue-600",
      bg: "bg-blue-50",
      trend: "+2.5%",
      status: parseFloat(latest.field1) < 30 ? "Critical" : "Optimal",
    },
    {
      label: "Temperature",
      value: `${latest.field2 || 0}°C`,
      icon: Thermometer,
      color: "text-orange-600",
      bg: "bg-orange-50",
      trend: "-0.8%",
      status: parseFloat(latest.field2) > 35 ? "High" : "Normal",
    },
    {
      label: "Humidity",
      value: `${latest.field3 || 0}%`,
      icon: Wind,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
      trend: "+1.2%",
      status: "Stable",
    },
    {
      label: "Motor Status",
      value: motorOn ? "Running" : "Standby",
      icon: Power,
      color: motorOn ? "text-green-600" : "text-slate-400",
      bg: motorOn ? "bg-green-50" : "bg-slate-50",
      status: motorOn ? "Active" : "Inactive",
    },
  ];

  const chartData = data.map(feed => ({
    time: new Date(feed.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    moisture: parseFloat(feed.field1),
    temp: parseFloat(feed.field2),
    humidity: parseFloat(feed.field3),
  }));

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Farm Overview</h1>
          <p className="text-slate-500 font-medium mt-1">Real-time monitoring from IoT sensors</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Last Sync</p>
            <p className="text-sm font-bold text-slate-600">{lastUpdate?.toLocaleTimeString() || "Never"}</p>
          </div>
          <button 
            onClick={fetchData}
            className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
          >
            <RefreshCw className={cn("w-5 h-5 text-slate-600", loading && "animate-spin")} />
          </button>
        </div>
      </div>

      {/* Alerts */}
      {parseFloat(latest.field1) < 30 && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-4 text-red-700 shadow-sm"
        >
          <div className="bg-red-100 p-2 rounded-full">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="font-bold">Critical Alert: Low Soil Moisture</p>
            <p className="text-sm opacity-90">Moisture level is below 30%. Automated irrigation system is recommended.</p>
          </div>
          <button className="ml-auto px-4 py-2 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 transition-colors">
            Start Motor
          </button>
        </motion.div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={cn(stat.bg, "p-3 rounded-2xl")}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <span className={cn(
                "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider",
                stat.status === "Critical" ? "bg-red-100 text-red-600" : 
                stat.status === "Optimal" || stat.status === "Active" ? "bg-green-100 text-green-600" : 
                "bg-slate-100 text-slate-600"
              )}>
                {stat.status}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-bold">{stat.label}</p>
            <div className="flex items-end gap-2 mt-1">
              <h3 className="text-2xl font-extrabold text-slate-900">{stat.value}</h3>
              {stat.trend && (
                <span className={cn(
                  "text-xs font-bold mb-1 flex items-center gap-0.5",
                  stat.trend.startsWith("+") ? "text-green-500" : "text-red-500"
                )}>
                  <TrendingUp className={cn("w-3 h-3", stat.trend.startsWith("-") && "rotate-180")} />
                  {stat.trend}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-900">Environmental Trends</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-xs font-bold text-slate-500">Moisture</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-xs font-bold text-slate-500">Temp</span>
              </div>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="moisture" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorMoisture)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="temp" 
                  stroke="#f97316" 
                  strokeWidth={3}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weather Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-[40px] text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold">Local Weather</h3>
              <CloudSun className="w-10 h-10 text-green-400" />
            </div>
            <div className="flex-1 flex flex-col justify-center text-center">
              <h2 className="text-6xl font-extrabold mb-2">28°C</h2>
              <p className="text-green-400 font-bold text-lg">Partly Cloudy</p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <p className="text-xs text-slate-400 font-bold uppercase mb-1">Humidity</p>
                  <p className="text-lg font-bold">64%</p>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <p className="text-xs text-slate-400 font-bold uppercase mb-1">Wind</p>
                  <p className="text-lg font-bold">12 km/h</p>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-sm text-slate-400 font-medium">Forecast: Light rain expected in the evening.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
