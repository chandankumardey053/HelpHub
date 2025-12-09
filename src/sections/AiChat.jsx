import React, { useState } from "react";
import { FaRobot, FaPaperPlane, FaUserCircle } from "react-icons/fa";
import { motion } from "framer-motion";

const AIChat = () => {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! I’m your Disaster & Weather Assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const botReply = {
        sender: "bot",
        text: getBotReply(input),
      };
      setMessages((prev) => [...prev, botReply]);
    }, 1000);
  };

  // 🔥 UPDATED BOT KNOWLEDGE BASE: More disaster management responses
  const getBotReply = (text) => {
    text = text.toLowerCase();

    // Basic
    if (text.includes("weather"))
      return "🌤️ Current weather looks stable! Always carry water, avoid direct sun, and stay updated.";
    if (text.includes("help") || text.includes("emergency"))
      return "🚨 For emergencies call 112 (India). You can request ambulance, fire, or police support.";
    if (text.includes("flood"))
      return "⚠️ Flood Alert Precautions:\n• Move to higher ground immediately.\n• Disconnect electrical appliances.\n• Avoid walking through floodwater.\n• Keep a charged phone and emergency kit ready.";
    if (text.includes("earthquake"))
      return "🌍 Earthquake Safety Tips:\n• Drop, Cover & Hold On.\n• Stay away from windows or heavy furniture.\n• If outside, move to open ground.\n• Don't use elevators.";

    // Cyclone
    if (text.includes("cyclone") || text.includes("hurricane"))
      return "🌀 Cyclone Safety:\n• Stay indoors and secure windows.\n• Keep emergency lights, food, and medicines ready.\n• Avoid traveling through coastal areas.\n• Follow official IMD warnings.";

    // Heatwave
    if (text.includes("heat") || text.includes("heatwave"))
      return "🔥 Heatwave Precautions:\n• Drink plenty of water.\n• Avoid going out between 12 PM – 4 PM.\n• Wear light cotton clothes.\n• Never leave kids or pets in parked vehicles.";

    // Thunderstorm / Lightning
    if (text.includes("lightning") || text.includes("thunder"))
      return "⛈️ Thunderstorm & Lightning Safety:\n• Stay indoors.\n• Avoid using wired electronics.\n• Stay away from trees, poles, and open fields.\n• Do not stand near windows.";

    // Fire safety
    if (text.includes("fire"))
      return "🔥 Fire Safety Tips:\n• Use water only if it's NOT an electrical or oil fire.\n• For electrical fires, switch off the power and use a fire extinguisher.\n• Crawl low under smoke.\n• Evacuate immediately and call 101.";

    // Landslide
    if (text.includes("landslide"))
      return "🏔️ Landslide Safety:\n• Stay away from steep slopes.\n• Avoid driving during heavy rainfall.\n• Listen for unusual ground sounds.\n• Move to higher, stable ground quickly.";

    // Tsunami
    if (text.includes("tsunami"))
      return "🌊 Tsunami Safety:\n• Move to higher ground immediately.\n• Stay at least 3 km away from the coastline.\n• Do not return until officials declare safety.\n• Follow IMD & NDMA alerts.";

    // First Aid
    if (text.includes("first aid") || text.includes("injury"))
      return "🩹 First Aid Tips:\n• For bleeding: Apply pressure with a clean cloth.\n• For burns: Cool under running water for 20 minutes.\n• For fractures: Immobilize and avoid movement.\n• Call emergency services if severe.";

    // Road Accident
    if (text.includes("accident") || text.includes("road"))
      return "🚗 Road Accident Steps:\n• Stay calm and check injuries.\n• Call 112 for emergency help.\n• Do not move injured persons unless necessary.\n• Take photos and note vehicle numbers.";

    // Gas Leak
    if (text.includes("gas") || text.includes("leak"))
      return "⚠️ Gas Leak Precautions:\n• Turn off gas supply immediately.\n• Do NOT light matches or turn on switches.\n• Open windows and ventilate the area.\n• Move outdoors and call emergency support.";

    // Emergency Kit
    if (text.includes("kit") || text.includes("prepare"))
      return "🎒 Emergency Kit Essentials:\n• Drinking water (3 days supply)\n• Flashlight & batteries\n• Medicines & first aid\n• Power bank\n• Dry snacks\n• Identity documents\n• Whistle & emergency contacts";

    // General fallback
    return "🤖 I’m learning more every day! You can ask me about earthquakes, floods, cyclones, heatwaves, thunderstorms, fire safety, first aid, landslides, and more.";
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 via-black to-gray-900 text-white flex flex-col items-center py-16 px-4 pt-25">
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-3xl font-bold text-center text-blue-400 mb-2 flex items-center gap-2"
      >
        <FaRobot /> AI Disaster Assistant
      </motion.h1>
      <p className="text-gray-300 text-center mb-8">
        Get instant help, weather info, or safety guidance from our AI assistant.
      </p>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl bg-white/10 backdrop-blur-md rounded-2xl shadow-lg p-4 flex flex-col h-[70vh]"
      >
        <div className="flex-1 overflow-y-auto space-y-4 p-2 custom-scrollbar">
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex items-start gap-2 max-w-[75%] ${
                  msg.sender === "user" ? "flex-row-reverse" : ""
                }`}
              >
                {msg.sender === "bot" ? (
                  <FaRobot className="text-blue-400 mt-1" />
                ) : (
                  <FaUserCircle className="text-gray-400 mt-1" />
                )}
                <p
                  className={`p-3 rounded-2xl text-sm whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700 text-gray-100"
                  }`}
                >
                  {msg.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 rounded-full bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSend}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition flex items-center gap-1"
          >
            <FaPaperPlane /> Send
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default AIChat;
