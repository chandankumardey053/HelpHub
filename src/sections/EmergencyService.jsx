import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaAmbulance,
  FaEnvelope,
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaHospital,
  FaUserShield,
  FaHome,
} from "react-icons/fa";
import { motion } from "framer-motion";

const EmergencyService = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "👋 Hello! I’m HelpBot. How can I assist you with your emergency today?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");

    setTimeout(() => {
      let response = "I'm here to assist you with any emergency information.";
      const lower = input.toLowerCase();

      if (lower.includes("ambulance"))
        response = "🚑 You can call the emergency ambulance service at 108 immediately.";
      else if (lower.includes("flood"))
        response = "🌊 Move to higher ground and contact NDRF at 011-23438252.";
      else if (lower.includes("earthquake"))
        response = "🏠 Stay away from buildings and call 112 if anyone is injured.";
      else if (lower.includes("fire"))
        response = "🔥 Call the fire service at 101 immediately and evacuate the area.";
      else if (lower.includes("ndrf"))
        response = "🛡️ Contact the NDRF helpline at +91-9711077372 for disaster rescue.";
      else if (lower.includes("hospital"))
        response = "🏥 Nearest hospitals: City General, Red Cross Medical, LifeCare Emergency.";
      else if (lower.includes("police"))
        response = "🚔 Nearest police stations: Central City HQ, North Point, River Road Outpost.";
      else if (lower.includes("shelter"))
        response = "🏠 Nearby shelters: Safe Haven Camp, City Community Hall, Greenfield School Shelter.";

      setMessages((prev) => [...prev, { sender: "bot", text: response }]);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-950 to-black text-white pt-30 pb-10 px-4 md:px-16 cursor-default">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-bold text-blue-400 mb-2">🚨 Emergency Services</h1>
        <p className="text-gray-300">
          In an emergency, every second counts — reach help quickly using the options below.
        </p>
      </motion.div>

      {/* Emergency Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Emergency Call */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl shadow-xl p-6 flex flex-col items-center text-center border border-gray-700 hover:border-red-500 transition-all"
        >
          <FaPhoneAlt className="text-red-500 text-5xl mb-4" />
          <h2 className="text-2xl font-semibold mb-2 text-white">Emergency Call</h2>
          <p className="text-gray-400 mb-4">
            Connect immediately with emergency helplines for police, fire, or medical help.
          </p>
          <a
            href="tel:112"
            className="bg-red-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-red-700 transition"
          >
            📞 Call 112 Now
          </a>
        </motion.div>

        {/* Ambulance */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl shadow-xl p-6 flex flex-col items-center text-center border border-gray-700 hover:border-blue-500 transition-all"
        >
          <FaAmbulance className="text-blue-400 text-5xl mb-4" />
          <h2 className="text-2xl font-semibold mb-2 text-white">Request Ambulance</h2>
          <p className="text-gray-400 mb-4">
            Need urgent medical help? Request an ambulance to your location instantly.
          </p>
          <a
            href="tel:108"
            className="bg-blue-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            🚑 Call 108 (Ambulance)
          </a>
        </motion.div>

        {/* Contact Team */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl shadow-xl p-6 flex flex-col items-center text-center border border-gray-700 hover:border-green-500 transition-all"
        >
          <FaEnvelope className="text-green-400 text-5xl mb-4" />
          <h2 className="text-2xl font-semibold mb-2 text-white">Contact Support Team</h2>
          <p className="text-gray-400 mb-4">
            Reach our 24/7 support team for disaster reports or urgent inquiries.
          </p>
          <a
            href="mailto:support@helphub.com"
            className="bg-green-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            📧 Email Support
          </a>
        </motion.div>
      </div>

      {/* NDRF + Chat Section */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl shadow-xl p-8 border border-gray-700 hover:border-yellow-400 transition-all"
        >
          <h2 className="text-3xl font-semibold text-yellow-400 mb-4 text-center">
            🛡️ Connect with NDRF
          </h2>
          <p className="text-gray-300 text-center mb-4">
            Get rescue and relief assistance during floods, earthquakes, and natural calamities.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="tel:+919711077372"
              className="bg-yellow-500 text-black px-6 py-2 rounded-lg hover:bg-yellow-600 transition font-semibold"
            >
              📞 Call NDRF
            </a>
            <a
              href="mailto:ndrfhq@nic.in"
              className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition"
            >
              ✉️ Email NDRF
            </a>
          </div>
        </motion.div>

        {/* Live Chat */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl shadow-xl p-8 border border-gray-700 hover:border-purple-500 flex flex-col items-center justify-center text-center transition-all"
        >
          <FaRobot className="text-purple-500 text-5xl mb-3" />
          <h2 className="text-3xl font-semibold text-purple-400 mb-2">Live Chat Support</h2>
          <p className="text-gray-300 mb-4">
            Talk to our AI assistant for instant disaster help and safety guidance.
          </p>
          <button
            onClick={() => setChatOpen(true)}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            💬 Start Live Chat
          </button>
        </motion.div>
      </div>

      {/* Nearby Centers */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-16 bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl shadow-xl p-8 border border-gray-700 hover:border-blue-500 transition-all"
      >
        <h2 className="text-3xl font-semibold text-blue-400 mb-6 text-center">
          📍 Nearby Assistance Centers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-300">
          {/* Hospitals */}
          <div className="flex flex-col items-center text-center">
            <FaHospital className="text-red-500 text-5xl mb-3" />
            <h3 className="font-semibold text-xl mb-2 text-white">Hospitals</h3>
            <ul className="text-sm space-y-1">
              <li>🏥 City General Hospital — +91 9876543210</li>
              <li>🏥 Red Cross Medical Center — +91 9123456780</li>
              <li>🏥 LifeCare Emergency Hospital — +91 9901122334</li>
            </ul>
          </div>

          {/* Police */}
          <div className="flex flex-col items-center text-center">
            <FaUserShield className="text-blue-400 text-5xl mb-3" />
            <h3 className="font-semibold text-xl mb-2 text-white">Police Stations</h3>
            <ul className="text-sm space-y-1">
              <li>🚔 Central City Police HQ — +91 9823456789</li>
              <li>🚓 North Point Police — +91 9832123456</li>
              <li>🚓 River Road Outpost — +91 9812345670</li>
            </ul>
          </div>

          {/* Shelters */}
          <div className="flex flex-col items-center text-center">
            <FaHome className="text-green-400 text-5xl mb-3" />
            <h3 className="font-semibold text-xl mb-2 text-white">Relief Shelters</h3>
            <ul className="text-sm space-y-1">
              <li>🏠 Safe Haven Relief Camp — +91 9801234567</li>
              <li>🏠 City Community Hall — +91 9876123450</li>
              <li>🏠 Greenfield School Shelter — +91 9867123400</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Chatbot UI */}
      {chatOpen && (
        <div className="fixed bottom-6 right-6 bg-gray-900 text-white rounded-2xl shadow-2xl w-80 md:w-96 flex flex-col border border-purple-600 z-50">
          <div className="flex justify-between items-center bg-purple-700 px-4 py-3 rounded-t-2xl">
            <div className="flex items-center gap-2">
              <FaRobot /> <span className="font-semibold">HelpBot Assistant</span>
            </div>
            <FaTimes
              onClick={() => setChatOpen(false)}
              className="cursor-pointer hover:text-gray-200"
            />
          </div>
          <div className="flex-1 overflow-y-auto p-4 h-80">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`mb-3 flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`px-3 py-2 rounded-lg text-sm max-w-[75%] ${
                    msg.sender === "user"
                      ? "bg-purple-600 text-white"
                      : "bg-gray-800 text-gray-200"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="flex border-t border-gray-700 p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message..."
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white outline-none"
            />
            <button
              onClick={handleSend}
              className="ml-2 bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700"
            >
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      {/* <div className="mt-10 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} HelpHub | Always ready to assist you in emergencies.
      </div> */}
    </div>
  );
};

export default EmergencyService;
