// outside india api........



// // Page1.jsx
// import React, { useState, useEffect } from "react";
// import GoogleMap from "../components/GoogleMap";
// import DisasterMap from "../components/Leaflet.jsx";
// import { NavLink } from "react-router-dom";
// import CustomCursor from "./CustomCursor.jsx";

// function Page1() {
//   const [alerts, setAlerts] = useState([]);
//   const [floods, setFloods] = useState([]);
//   const [disasters, setDisasters] = useState([]);

//   // 🌍 Fetch Earthquakes
//   useEffect(() => {
//     fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson")
//       .then((res) => res.json())
//       .then((data) => setDisasters(data.features || []))
//       .catch((err) => console.error("Error fetching disasters:", err));
//   }, []);

//   // 🌧 Fetch Flood Alerts
//   useEffect(() => {
//     fetch("https://environment.data.gov.uk/flood-monitoring/id/floods")
//       .then((res) => res.json())
//       .then((data) => setFloods(data.items || []))
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <div className="relative w-full min-h-screen bg-gradient-to-b from-black via-blue-950 to-black text-white">
//       <CustomCursor />

//       {/* Glowing Blue Background Effect */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.25)_0%,transparent_70%)] pointer-events-none"></div>

//       <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6 pt-28">

//         {/* 🌍 Earthquake Map */}
//         <section className="md:col-span-2 backdrop-blur-xl bg-white/10 border border-blue-700/40 rounded-2xl shadow-xl p-6">
//           <h2 className="text-xl font-semibold mb-4 text-blue-400">🌍 Live Earthquake Map</h2>
//           <div className="w-full h-80 rounded-xl overflow-hidden shadow-lg">
//             <DisasterMap />
//           </div>

//           {/* Mini Earthquake Stats */}
//           <div className="mt-6 grid grid-cols-3 gap-4 text-center">
//             <div className="bg-black/40 p-3 rounded-lg border border-blue-600/40">
//               <p className="text-2xl font-bold text-blue-400">{disasters.length}</p>
//               <p className="text-gray-300 text-sm">Recent Quakes</p>
//             </div>

//             <div className="bg-black/40 p-3 rounded-lg border border-yellow-500/40">
//               <p className="text-2xl font-bold text-yellow-400">
//                 {disasters.filter((d) => d.properties.mag >= 4).length}
//               </p>
//               <p className="text-gray-300 text-sm">Moderate+ Quakes</p>
//             </div>

//             <div className="bg-black/40 p-3 rounded-lg border border-red-600/40">
//               <p className="text-2xl font-bold text-red-400">
//                 {disasters.filter((d) => d.properties.mag >= 6).length}
//               </p>
//               <p className="text-gray-300 text-sm">Major Quakes</p>
//             </div>
//           </div>
//         </section>

//         {/* 🚨 Flood Alerts */}
//         <section
//           className="backdrop-blur-xl bg-white/10 border border-blue-700/40 rounded-2xl text-white shadow-xl p-6 h-[460px] overflow-auto"
//           style={{ scrollbarWidth: "none" }}
//         >
//           <h2 className="text-xl font-semibold mb-4 text-blue-400">
//             🚨 Flood Alerts
//           </h2>

//           <ul id="alert-list" className="space-y-5 text-sm">
//             {floods.length === 0 && (
//               <p className="text-gray-400 italic">No active flood alerts</p>
//             )}

//             {floods.map((flood, index) => (
//               <li
//                 key={index}
//                 className="border-l-4 border-blue-600 pl-3 bg-black/40 p-2 rounded-lg"
//               >
//                 <div className="font-semibold text-blue-300">
//                   – {flood.eaAreaName}
//                 </div>
//                 <div className="text-gray-400 text-xs">
//                   Severity: {flood.severityLevel} • {flood.timeRaised}
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </section>
//       </main>

//       {/* 📊 Quick Stats + 🛠 Resources */}
//       <section className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

//         {/* Stats */}
//         <div className="backdrop-blur-xl bg-white/10 border border-blue-700/40 rounded-2xl p-6">
//           <h2 className="text-xl font-semibold mb-4 text-blue-400">📊 Global Stats</h2>
//           <ul className="space-y-3 text-sm text-gray-300">
//             <li>
//               🌐 Active Disasters:{" "}
//               <span className="font-medium text-white">
//                 {floods.length + disasters.length}
//               </span>
//             </li>
//             <li>
//               👥 People Affected: <span className="font-medium text-white">1.2M+</span>
//             </li>
//             <li>
//               🔥 High-Risk Regions:{" "}
//               <span className="text-red-400 font-semibold">7+</span>
//             </li>
//           </ul>
//         </div>

//         {/* Resources */}
//         <div className="backdrop-blur-xl bg-white/10 border border-blue-700/40 rounded-2xl p-6">
//           <h2 className="text-xl font-semibold mb-4 text-blue-400">🛠 Emergency Resources</h2>
//           <ul className="space-y-2 text-sm">
//             <li>
//               <NavLink to="/SafeShelters" className="text-blue-400 hover:underline">
//                 🏠 Find Safe Shelters
//               </NavLink>
//             </li>
//             <li>
//               <NavLink to="/FirstAidGuide" className="text-blue-400 hover:underline">
//                 🩺 First Aid Guides
//               </NavLink>
//             </li>
//             <li>
//               <NavLink to="/EmergencyKits" className="text-blue-400 hover:underline">
//                 🎒 Emergency Survival Kits
//               </NavLink>
//             </li>
//             <li>
//               <NavLink to="/WeatherRadar" className="text-blue-400 hover:underline">
//                 🛰 Live Weather Radar
//               </NavLink>
//             </li>
//           </ul>
//         </div>
//       </section>

//       {/* 🛰 Weather Preview Feature */}
//       <section className="max-w-7xl mx-auto p-6">
//         <div className="backdrop-blur-xl bg-white/10 border border-blue-700/40 rounded-2xl p-6 text-center">
//           <h2 className="text-xl font-semibold mb-4 text-blue-400">
//             🛰 Live Satellite Weather Preview
//           </h2>

//           <div className="w-full h-64 rounded-xl overflow-hidden shadow-lg bg-gray-900">
//             <img
//               src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Himawari-8_true-color_2020-12-23_0130Z.jpg/640px-Himawari-8_true-color_2020-12-23_0130Z.jpg"
//               alt="Satellite View"
//               className="w-full h-full object-cover opacity-80 hover:opacity-100 transition"
//             />
//           </div>
//         </div>
//       </section>

//       {/* ⚡ Floating Action Button */}
//       <button
//         onClick={() => window.location.href = "/EmergencyService"}
//         className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-xl text-lg font-bold animate-pulse"
//       >
//         🚨 SOS
//       </button>
//     </div>
//   );
// }

// export default Page1;







// indian Api

// Page1.jsx
import React, { useState, useEffect } from "react";
import DisasterMap from "../components/Leaflet.jsx";
import { NavLink } from "react-router-dom";
import CustomCursor from "./CustomCursor.jsx";

function Page1() {
  const [floods, setFloods] = useState([]);
  const [disasters, setDisasters] = useState([]);

  // 🇮🇳 Fetch India Earthquakes (NCS API)
  useEffect(() => {
    fetch("https://api.piyushacharya.me/earthquakes")
      .then((res) => res.json())
      .then((data) => {
        setDisasters(data?.data || []);
      })
      .catch((err) => console.error("Error fetching Indian earthquakes:", err));
  }, []);

  // 🇮🇳 Fetch India Flood Alerts (ReliefWeb API)
  useEffect(() => {
    fetch(
      "https://api.reliefweb.int/v1/disasters?profile=full&filter[field]=country&filter[value]=India"
    )
      .then((res) => res.json())
      .then((data) => {
        const floodEvents = data?.data?.filter(
          (e) => e.fields?.type === "Flood"
        );
        setFloods(floodEvents || []);
      })
      .catch((err) => console.error("Error fetching Indian floods:", err));
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-black via-blue-950 to-black text-white">
      <CustomCursor />

      {/* Blue Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.25)_0%,transparent_70%)] pointer-events-none"></div>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6 pt-28">

        {/* 🇮🇳 Earthquake Map */}
        <section className="md:col-span-2 backdrop-blur-xl bg-white/10 border border-blue-700/40 rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-blue-400">🇮🇳 India – Live Earthquake Map</h2>
          <div className="w-full h-80 rounded-xl overflow-hidden shadow-lg">
            <DisasterMap />
          </div>

          {/* Mini Stats */}
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">

            <div className="bg-black/40 p-3 rounded-lg border border-blue-600/40">
              <p className="text-2xl font-bold text-blue-400">{disasters.length}</p>
              <p className="text-gray-300 text-sm">Recent Quakes</p>
            </div>

            <div className="bg-black/40 p-3 rounded-lg border border-yellow-500/40">
              <p className="text-2xl font-bold text-yellow-400">
                {disasters.filter((d) => d.magnitude >= 4).length}
              </p>
              <p className="text-gray-300 text-sm">Moderate+ Quakes</p>
            </div>

            <div className="bg-black/40 p-3 rounded-lg border border-red-600/40">
              <p className="text-2xl font-bold text-red-400">
                {disasters.filter((d) => d.magnitude >= 6).length}
              </p>
              <p className="text-gray-300 text-sm">Major Quakes</p>
            </div>
          </div>
        </section>

        {/* 🇮🇳 Flood Alerts */}
        <section className="backdrop-blur-xl bg-white/10 border border-blue-700/40 rounded-2xl text-white shadow-xl p-6 h-[460px] overflow-auto"
          style={{ scrollbarWidth: "none" }}>
          <h2 className="text-xl font-semibold mb-4 text-blue-400">🚨 India Flood Alerts</h2>

          <ul className="space-y-4 text-sm">

            {floods.length === 0 && (
              <p className="text-gray-400 italic">No active flood alerts</p>
            )}

            {floods.map((flood, i) => (
              <li key={i} className="border-l-4 border-blue-600 pl-3 bg-black/40 p-2 rounded-lg">
                <div className="font-semibold text-blue-300">
                  – {flood.fields.name}
                </div>
                <div className="text-gray-400 text-xs">
                  {flood.fields.country} • {flood.fields.status}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* Quick Stats + Resources */}
      <section className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

        {/* Stats */}
        <div className="backdrop-blur-xl bg-white/10 border border-blue-700/40 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-blue-400">📊 India Disaster Stats</h2>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>
              Active Events:{" "}
              <span className="font-medium text-white">
                {floods.length + disasters.length}
              </span>
            </li>
            <li>
              High-Risk Regions:{" "}
              <span className="text-red-400 font-semibold">
                {Math.ceil((floods.length + disasters.length) / 3)}
              </span>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div className="backdrop-blur-xl bg-white/10 border border-blue-700/40 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-blue-400">🛠 Emergency Resources</h2>
          <ul className="space-y-2 text-sm">
            <li><NavLink to="/SafeShelters" className="text-blue-400 hover:underline">🏠 Safe Shelters (India)</NavLink></li>
            <li><NavLink to="/FirstAidGuide" className="text-blue-400 hover:underline">🩺 First Aid Guides</NavLink></li>
            <li><NavLink to="/EmergencyKits" className="text-blue-400 hover:underline">🎒 Survival Kits</NavLink></li>
            <li><NavLink to="/WeatherRadar" className="text-blue-400 hover:underline">🛰 Live Weather Radar</NavLink></li>
          </ul>
        </div>
      </section>

      {/* Satellite */}
      <section className="max-w-7xl mx-auto p-6">
        <div className="backdrop-blur-xl bg-white/10 border border-blue-700/40 rounded-2xl p-6 text-center">
          <h2 className="text-xl font-semibold mb-4 text-blue-400">🛰 Live India Satellite View</h2>

          <div className="w-full h-64 rounded-xl overflow-hidden shadow-lg bg-gray-900">
            <img
              src="https://isro.gov.in/media_isro/image/index/Himawari8-full.jpg"
              alt="Satellite View"
              className="w-full h-full object-cover opacity-80 hover:opacity-100 transition"
            />
          </div>
        </div>
      </section>

      {/* SOS Button */}
      <button
        onClick={() => (window.location.href = "/EmergencyService")}
        className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-xl text-lg font-bold animate-pulse">
        🚨 SOS
      </button>
    </div>
  );
}

export default Page1;

