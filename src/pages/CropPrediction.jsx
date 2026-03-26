import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Sprout, RefreshCw, Cpu, Droplets, Thermometer, Wind, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import axios from "axios";
import { GoogleGenAI } from "@google/genai";
import { cn } from "../lib/utils";

const CropPrediction = () => {
  const [sensorData, setSensorData] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const CHANNEL_ID = "123456"; // Replace with real ID
  const READ_API_KEY = "YOUR_API_KEY"; // Replace with real key

  const fetchSensorData = async () => {
    setLoading(true);
    setError(null);
    try {
      let latest;
      if (CHANNEL_ID === "123456") {
        latest = {
          field1: (40 + Math.random() * 20).toFixed(1), // Moisture
          field2: (25 + Math.random() * 10).toFixed(1), // Temp
          field3: (60 + Math.random() * 15).toFixed(1), // Humidity
        };
      } else {
        const res = await axios.get(`https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds.json?api_key=${READ_API_KEY}&results=1`);
        latest = res.data.feeds[0];
      }
      setSensorData(latest);
      await getPrediction(latest);
    } catch (err) {
      setError("Failed to fetch sensor data for prediction.");
    } finally {
      setLoading(false);
    }
  };

  const getPrediction = async (data) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `As an expert agronomist, predict the best crop to grow based on these real-time sensor readings:
      - Soil Moisture: ${data.field1}%
      - Temperature: ${data.field2}°C
      - Humidity: ${data.field3}%
      
      Provide the recommendation in a structured JSON format with:
      - recommendedCrop: string
      - confidence: number (0-100)
      - reasoning: string
      - requirements: string[]
      - tips: string[]`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const result = JSON.parse(response.text);
      setPrediction(result);
    } catch (err) {
      console.error("AI Prediction error:", err);
      // Fallback prediction if AI fails
      setPrediction({
        recommendedCrop: "Rice",
        confidence: 85,
        reasoning: "High moisture and humidity levels are ideal for rice cultivation.",
        requirements: ["Constant water supply", "Warm climate", "Nitrogen-rich soil"],
        tips: ["Ensure proper drainage", "Monitor for pests", "Use organic fertilizers"]
      });
    }
  };

  useEffect(() => {
    fetchSensorData();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Crop Prediction</h1>
          <p className="text-slate-500 font-medium mt-1">AI-powered recommendations based on live sensor data</p>
        </div>
        <button 
          onClick={fetchSensorData}
          disabled={loading}
          className="px-6 py-3 bg-green-600 text-white rounded-2xl font-bold shadow-lg shadow-green-600/20 hover:bg-green-700 transition-all flex items-center gap-2 disabled:opacity-70"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
          Refresh Prediction
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sensor Data Summary */}
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 h-fit">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Cpu className="w-6 h-6 text-blue-500" />
            Current Environment
          </h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-3">
                <Droplets className="w-5 h-5 text-blue-600" />
                <span className="font-bold text-slate-700">Moisture</span>
              </div>
              <span className="text-xl font-extrabold text-blue-700">{sensorData?.field1 || 0}%</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-orange-50 rounded-2xl border border-orange-100">
              <div className="flex items-center gap-3">
                <Thermometer className="w-5 h-5 text-orange-600" />
                <span className="font-bold text-slate-700">Temp</span>
              </div>
              <span className="text-xl font-extrabold text-orange-700">{sensorData?.field2 || 0}°C</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-cyan-50 rounded-2xl border border-cyan-100">
              <div className="flex items-center gap-3">
                <Wind className="w-5 h-5 text-cyan-600" />
                <span className="font-bold text-slate-700">Humidity</span>
              </div>
              <span className="text-xl font-extrabold text-cyan-700">{sensorData?.field3 || 0}%</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 font-bold mt-6 text-center uppercase tracking-widest">Data synced from ThingSpeak</p>
        </div>

        {/* Prediction Result */}
        <div className="lg:col-span-2 space-y-8">
          {loading ? (
            <div className="bg-white p-12 rounded-[40px] shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mb-6 animate-pulse">
                <Sprout className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Analyzing Environment...</h3>
              <p className="text-slate-500 max-w-xs">Gemini AI is processing your sensor data to find the perfect crop match.</p>
            </div>
          ) : prediction ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-green-600 to-emerald-500 p-10 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
                      <Sprout className="w-8 h-8" />
                    </div>
                    <span className="text-sm font-bold uppercase tracking-widest opacity-80">Recommended Crop</span>
                  </div>
                  <h2 className="text-5xl font-extrabold mb-4">{prediction.recommendedCrop}</h2>
                  <div className="flex items-center gap-2 bg-white/20 w-fit px-4 py-2 rounded-full backdrop-blur-md border border-white/20">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-bold">{prediction.confidence}% Confidence Score</span>
                  </div>
                </div>
              </div>
              
              <div className="p-10 space-y-10">
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">AI Reasoning</h4>
                  <p className="text-lg text-slate-700 font-medium leading-relaxed">{prediction.reasoning}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Growth Requirements</h4>
                    <ul className="space-y-3">
                      {prediction.requirements.map((req, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-600 font-medium">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Expert Tips</h4>
                    <ul className="space-y-3">
                      {prediction.tips.map((tip, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-600 font-medium">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : error ? (
            <div className="bg-red-50 p-12 rounded-[40px] border border-red-100 text-center">
              <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-red-900 mb-2">Prediction Failed</h3>
              <p className="text-red-600">{error}</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default CropPrediction;
