import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Sprout, Cpu, Droplets, Bug, MessageSquare, ArrowRight, CheckCircle2 } from "lucide-react";

const LandingPage = () => {
  const features = [
    {
      title: "IoT Monitoring",
      description: "Real-time tracking of soil moisture, temperature, and humidity sensors.",
      icon: Cpu,
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      title: "Automated Irrigation",
      description: "Smart water management system that responds to soil needs automatically.",
      icon: Droplets,
      color: "text-cyan-500",
      bg: "bg-cyan-50",
    },
    {
      title: "AI Disease Detection",
      description: "Identify crop diseases instantly using advanced computer vision technology.",
      icon: Bug,
      color: "text-green-500",
      bg: "bg-green-50",
    },
    {
      title: "AI Chatbot Support",
      description: "24/7 multilingual assistant for all your farming queries and advice.",
      icon: MessageSquare,
      color: "text-purple-500",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sprout className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold tracking-tight text-slate-900">SmartFarm</span>
          </div>
          <div className="flex items-center gap-8">
            <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-green-600 transition-colors">Login</Link>
            <Link to="/signup" className="px-6 py-2.5 bg-green-600 text-white rounded-full text-sm font-bold shadow-lg shadow-green-600/20 hover:bg-green-700 transition-all hover:scale-105">Sign Up</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-green-50 rounded-full blur-3xl -z-10 opacity-50"></div>
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
              Smart Farming using <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">IoT and AI</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
              Revolutionizing agriculture with real-time monitoring, automation, and AI-driven decision making for a sustainable future.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="w-full sm:w-auto px-10 py-4 bg-slate-900 text-white rounded-2xl text-lg font-bold shadow-2xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group">
                Get Started Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/login" className="w-full sm:w-auto px-10 py-4 bg-white border-2 border-slate-200 text-slate-900 rounded-2xl text-lg font-bold hover:border-green-600 hover:text-green-600 transition-all">
                View Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Powerful Features for Modern Farmers</h2>
            <p className="text-slate-600 font-medium">Everything you need to manage your farm smarter, not harder.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`${feature.bg} w-14 h-14 rounded-2xl flex items-center justify-center mb-6`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">Precision Agriculture <br /> at Your Fingertips</h2>
            <div className="space-y-6">
              {[
                "Real-time sensor data visualization",
                "Advanced crop health diagnostics",
                "Automated irrigation scheduling",
                "Predictive analytics for yield optimization"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="bg-green-100 p-1 rounded-full">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-lg font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <div className="bg-gradient-to-br from-green-400 to-emerald-600 w-full aspect-square rounded-[40px] shadow-2xl overflow-hidden relative group">
                <img 
                  src="https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&q=80&w=1000" 
                  alt="Smart Farming" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl">
                   <p className="text-white font-bold text-xl mb-1">IoT Node Active</p>
                   <p className="text-white/80 text-sm">Monitoring 12 sensors in Sector A</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Sprout className="w-8 h-8 text-green-400" />
            <span className="text-2xl font-bold tracking-tight">SmartFarm</span>
          </div>
          <p className="text-slate-400 text-sm">© 2026 Smart Farming IoT + AI. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
