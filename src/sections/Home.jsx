import React from "react";
import { useNavigate } from "react-router-dom";
import LoaderPage from "./LoadingPage";
import CustomCursor from "./CustomCursor";
import {
  FaExclamationTriangle,
  FaCloudShowersHeavy,
  FaFire,
  FaGlobeAsia,
  FaComments,
  FaPhoneAlt,
  FaHeartbeat,
  FaMapMarkedAlt,
} from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();

  const RedirectDashboard = () => navigate("/Dashboard");
  const RedirectEmergency = () => navigate("/EmergencyService");
  const RedirectChat = () => navigate("/AIChat"); // 👈 New route for Chat page

  return (
    <>
      <div className="relative w-full min-h-screen bg-gradient-to-b pt-20 from-black via-blue-950 to-black flex flex-col items-center text-center text-white overflow-hidden">
        {/* <LoaderPage /> */}
        <CustomCursor />

        {/* Animated Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,255,0.3)_0%,transparent_70%)] animate-pulse"></div>

        {/* HERO SECTION */}
        <section className="mt-24 px-5">
          <h1 className="text-4xl lg:text-6xl font-extrabold mb-4">
            <span className="text-blue-500">Real-Time Disaster</span> Alert System
          </h1>
          <p className="text-gray-300 text-sm lg:text-lg max-w-3xl mx-auto mb-6">
            Stay informed and protected. Get real-time disaster alerts, access emergency
            help, and connect with rescue teams instantly.
          </p>

          {/* Live Alert Banner */}
          <div className="bg-red-600/70 rounded-lg py-2 px-6 text-sm mb-6 animate-pulse w-fit mx-auto font-semibold shadow-lg">
            ⚠️ Cyclone Alert: Heavy rainfall expected in Odisha & West Bengal within 24 hours.
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={RedirectDashboard}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-800 text-white rounded-lg font-semibold transition-all duration-300"
            >
              Get Started
            </button>
            <button
              onClick={RedirectEmergency}
              className="px-6 py-3 bg-red-600 hover:bg-red-800 text-white rounded-lg font-semibold transition-all duration-300"
            >
              Emergency Services
            </button>
            <button
              onClick={RedirectChat} // 👈 Redirects to AI Chat Page
              className="px-6 py-3 bg-green-600 hover:bg-green-800 text-white rounded-lg font-semibold transition-all duration-300 flex items-center gap-2"
            >
              <FaComments /> Live Chat Support
            </button>
          </div>
        </section>

        {/* DISASTER INFO CARDS */}
        <section className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-8 max-w-6xl">
          {[
            {
              icon: <FaCloudShowersHeavy className="text-blue-400 text-4xl mb-3 mx-auto" />,
              title: "Flood Alerts",
              desc: "Monitor rising river levels and get real-time flood warnings.",
            },
            {
              icon: <FaFire className="text-red-400 text-4xl mb-3 mx-auto" />,
              title: "Wildfire Zones",
              desc: "Track wildfire spread and evacuation routes instantly.",
            },
            {
              icon: <FaExclamationTriangle className="text-yellow-400 text-4xl mb-3 mx-auto" />,
              title: "Earthquake Updates",
              desc: "Receive seismic alerts and safety instructions in real-time.",
            },
            {
              icon: <FaGlobeAsia className="text-green-400 text-4xl mb-3 mx-auto" />,
              title: "Global Tracker",
              desc: "View live disasters worldwide with our interactive map.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="bg-gray-900 hover:bg-gray-800 p-6 rounded-xl shadow-lg transition-all hover:scale-105 cursor-pointer"
            >
              {card.icon}
              <h3 className="text-lg font-bold mb-2">{card.title}</h3>
              <p className="text-gray-400 text-sm">{card.desc}</p>
            </div>
          ))}
        </section>

        {/* STATS SECTION */}
        <section className="mt-16 text-center w-full max-w-6xl px-4">
          <h2 className="text-3xl font-semibold mb-6 text-blue-400">Live Global Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Active Disasters", value: "12" },
              { label: "Lives Saved", value: "4,520+" },
              { label: "Alerts Sent", value: "35,000+" },
              { label: "Countries Covered", value: "85+" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-gray-900 rounded-xl p-6 shadow-md hover:shadow-xl transition-all"
              >
                <h3 className="text-3xl font-bold text-blue-500">{stat.value}</h3>
                <p className="text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* MAP PREVIEW */}
        <section className="mt-20 text-center px-8">
          <h2 className="text-3xl font-semibold mb-4 text-blue-400">Live Disaster Map</h2>
          <p className="text-gray-400 mb-6">
            Explore global disaster patterns, risk zones, and relief centers.
          </p>
          <div className="bg-gray-800 rounded-xl p-6 w-full max-w-4xl mx-auto shadow-xl relative">
            <FaMapMarkedAlt className="absolute text-gray-600 text-9xl opacity-30 inset-0 m-auto" />
            <p className="text-gray-400 italic">[Map Integration Coming Soon]</p>
          </div>
        </section>

        {/* HELP & RESOURCES */}
        <section className="mt-20 mb-24 px-8 text-center"> {/* added mb-24 for footer gap */}
          <h2 className="text-3xl font-semibold mb-6 text-blue-400">Help & Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-105 transition-all">
              <FaPhoneAlt className="text-yellow-500 text-3xl mb-3 mx-auto" />
              <h3 className="font-bold mb-2">Emergency Helpline</h3>
              <p className="text-gray-400 text-sm mb-2">Call 112 (India) or local helpline.</p>
              <button
                onClick={RedirectEmergency}
                className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-800"
              >
                Contact Now
              </button>
            </div>
            <div className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-105 transition-all">
              <FaHeartbeat className="text-red-500 text-3xl mb-3 mx-auto" />
              <h3 className="font-bold mb-2">First Aid & Survival</h3>
              <p className="text-gray-400 text-sm mb-2">
                Learn essential survival and first aid techniques.
              </p>
              <button
                onClick={() => navigate("/Resources")}
                className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-800"
              >
                Learn More
              </button>
            </div>
            <div className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-105 transition-all">
              <FaGlobeAsia className="text-blue-400 text-3xl mb-3 mx-auto" />
              <h3 className="font-bold mb-2">Volunteer</h3>
              <p className="text-gray-400 text-sm mb-2">
                Join hands with our global rescue and relief mission.
              </p>
              <button
                onClick={() => navigate("/Volunteer")}
                className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-800"
              >
                Get Involved
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
