// // for outside india api
// import React, { useEffect, useState } from "react";
// import CustomCursor from "./CustomCursor";

// const LiveAlert = () => {
//   const [earthquakes, setEarthquakes] = useState([]);
//   const [floods, setFloods] = useState([]);
//   const [weatherAlerts, setWeatherAlerts] = useState([]);
//   const [cyclones, setCyclones] = useState([]);

//   // 🌍 GLOBAL EARTHQUAKES (USGS)
//   useEffect(() => {
//     fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson")
//       .then((res) => res.json())
//       .then((data) => setEarthquakes(data.features || []))
//       .catch((err) => console.log("Earthquake error:", err));
//   }, []);

//   // 🌧 GLOBAL WEATHER ALERTS (Open-Meteo)
//   useEffect(() => {
//     fetch("https://api.open-meteo.com/v1/warnings?latitude=20&longitude=78&daily=weather_alerts")
//       .then((res) => res.json())
//       .then((data) => setWeatherAlerts(data.alerts || []))
//       .catch((err) => console.log("Weather alert err:", err));
//   }, []);

//   // 🌊 FLOOD ALERTS – UK + Global sample (Environment Agency API)
//   useEffect(() => {
//     fetch("https://environment.data.gov.uk/flood-monitoring/id/floods")
//       .then((res) => res.json())
//       .then((data) => setFloods(data.items || []))
//       .catch((err) => console.log("Flood error:", err));
//   }, []);

//   // 🌀 GLOBAL CYCLONES (GDACS API)
//   useEffect(() => {
//     fetch("https://www.gdacs.org/xml/eventsxml/rss.xml")
//       .then((res) => res.text())
//       .then((str) => new window.DOMParser().parseFromString(str, "text/xml"))
//       .then((data) => {
//         const items = [...data.querySelectorAll("item")];
//         setCyclones(items);
//       })
//       .catch((err) => console.log("Cyclone error:", err));
//   }, []);

//   return (
//     <div className="relative w-full min-h-screen bg-gradient-to-b from-black via-blue-950 to-black text-white">
//       <CustomCursor />

//       {/* Glow Effect */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.25)_0%,transparent_70%)] pointer-events-none"></div>

//       <main className="max-w-7xl mx-auto p-6 pt-28 grid grid-cols-1 md:grid-cols-2 gap-6">

//         {/* 🌍 GLOBAL EARTHQUAKES LIST */}
//         <section className="bg-white/10 backdrop-blur-xl border border-blue-700/40 p-6 rounded-2xl shadow-xl h-[450px] overflow-y-auto">
//           <h2 className="text-2xl font-semibold text-blue-400 mb-4">🌍 Global Earthquake Alerts</h2>
//           {earthquakes.length === 0 && (
//             <p className="text-gray-400">No recent global earthquakes.</p>
//           )}

//           <ul className="space-y-4 text-sm">
//             {earthquakes.map((eq, index) => (
//               <li
//                 key={index}
//                 className="bg-black/40 p-3 rounded-lg border-l-4 border-red-500"
//               >
//                 <p className="font-semibold text-red-400">
//                   M{eq.properties.mag} – {eq.properties.place}
//                 </p>
//                 <p className="text-xs text-gray-300">
//                   {new Date(eq.properties.time).toLocaleString()}
//                 </p>
//               </li>
//             ))}
//           </ul>
//         </section>

//         {/* 🌊 GLOBAL FLOOD ALERTS */}
//         <section className="bg-white/10 backdrop-blur-xl border border-blue-700/40 p-6 rounded-2xl shadow-xl h-[450px] overflow-y-auto">
//           <h2 className="text-2xl font-semibold text-blue-400 mb-4">🌧 Global Flood Alerts</h2>

//           {floods.length === 0 && <p className="text-gray-400">No active flood alerts.</p>}

//           <ul className="space-y-4 text-sm">
//             {floods.map((flood, index) => (
//               <li
//                 key={index}
//                 className="bg-black/40 p-3 rounded-lg border-l-4 border-blue-500"
//               >
//                 <p className="font-semibold text-blue-300">
//                   🌊 {flood.eaAreaName}
//                 </p>
//                 <p className="text-gray-300 text-xs">
//                   Severity: {flood.severityLevel} — {flood.timeRaised}
//                 </p>
//               </li>
//             ))}
//           </ul>
//         </section>

//         {/* ☀ GLOBAL WEATHER ALERTS */}
//         <section className="bg-white/10 backdrop-blur-xl border border-blue-700/40 p-6 rounded-2xl shadow-xl h-[450px] overflow-y-auto">
//           <h2 className="text-2xl font-semibold text-blue-400 mb-4">🌦 Global Weather Alerts</h2>

//           {weatherAlerts.length === 0 && <p className="text-gray-400">No weather alerts.</p>}

//           <ul className="space-y-4 text-sm">
//             {weatherAlerts.map((alert, i) => (
//               <li key={i} className="bg-black/40 p-3 rounded-lg border-l-4 border-yellow-400">
//                 <p className="text-yellow-300 font-semibold">{alert.event}</p>
//                 <p className="text-gray-300 text-xs">{alert.description}</p>
//               </li>
//             ))}
//           </ul>
//         </section>

//         {/* 🌀 GLOBAL CYCLONES */}
//         <section className="bg-white/10 backdrop-blur-xl border border-blue-700/40 p-6 rounded-2xl shadow-xl h-[450px] overflow-y-auto">
//           <h2 className="text-2xl font-semibold text-blue-400 mb-4">🌀 Global Cyclone Alerts</h2>

//           {cyclones.length === 0 && <p className="text-gray-400">No cyclone alerts.</p>}

//           <ul className="space-y-4 text-sm">
//             {cyclones.map((cy, index) => (
//               <li
//                 key={index}
//                 className="bg-black/40 p-3 rounded-lg border-l-4 border-purple-500"
//               >
//                 <p className="text-purple-300 font-semibold">{cy.querySelector("title")?.textContent}</p>
//                 <p className="text-gray-300 text-xs">{cy.querySelector("description")?.textContent.slice(0, 200)}...</p>
//               </li>
//             ))}
//           </ul>
//         </section>

//       </main>

//       {/* Satellite preview */}
//       <section className="max-w-7xl mx-auto p-6">
//         <div className="bg-white/10 backdrop-blur-xl border border-blue-700/40 rounded-2xl p-6 text-center">
//           <h2 className="text-xl font-semibold mb-4 text-blue-400">🛰 Live Satellite Weather Preview</h2>

//           <div className="w-full h-64 rounded-xl overflow-hidden shadow-xl bg-black">
//             <img
//               src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Himawari-8_true-color_2020-12-23_0130Z.jpg/640px-Himawari-8_true-color_2020-12-23_0130Z.jpg"
//               alt="Satellite View"
//               className="w-full h-full object-cover opacity-80 hover:opacity-100 transition"
//             />
//           </div>
//         </div>
//       </section>

//       {/* SOS Button */}
//       <button
//         onClick={() => (window.location.href = "/EmergencyService")}
//         className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-xl text-lg font-bold animate-pulse"
//       >
//         🚨 SOS
//       </button>
//     </div>
//   );
// };

// export default LiveAlert;






// for indian api


import React, { useEffect, useState } from "react";
import { FaExclamationTriangle, FaMapMarkerAlt, FaCompass } from "react-icons/fa";

import Loader from "../components/Loader";
import CustomCursor from "./CustomCursor";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconSize: [25, 41],
});

const LiveAlert = () => {
  const [alerts, setAlerts] = useState([]);
  const [locations, setLocations] = useState({});
  const [satelliteView, setSatelliteView] = useState(false);
  const [loading, setLoading] = useState(true);

  // ---------- FETCH ALL INDIAN ALERTS ----------
  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1️⃣ India Earthquakes
        const eqRes = await fetch(
          "https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minmagnitude=3&orderby=time&limit=60"
        );
        const eqData = await eqRes.json();
        const indiaEQ = eqData.features
          .filter((e) => e.properties.place?.toLowerCase().includes("india"))
          .map((e) => ({
            type: "Earthquake",
            region: e.properties.place,
            magnitude: e.properties.mag,
            severity:
              e.properties.mag >= 6
                ? "Major"
                : e.properties.mag >= 4
                ? "Moderate"
                : "Minor",
            time: new Date(e.properties.time).toLocaleString(),
          }));

        // 2️⃣ India Flood Disasters
        const flRes = await fetch(
          "https://api.reliefweb.int/v1/disasters?profile=full&filter[field]=country&filter[value]=India"
        );
        const flData = await flRes.json();
        const indiaFloods =
          flData.data?.map((f) => ({
            type: "Flood",
            region: f.fields?.name || "Unknown region",
            severity: f.fields?.status || "Info",
            time: f.fields?.date?.created || "N/A",
          })) || [];

        // 3️⃣ COMBINE ALERTS
        const combined = [...indiaEQ, ...indiaFloods];

        setAlerts(combined);
      } catch (err) {
        console.error("Live Alert Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ---------- FETCH COORDINATES ----------
  useEffect(() => {
    const loadLocations = async () => {
      const locs = {};

      for (const a of alerts) {
        if (!a.region) continue;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/search?q=${a.region}, India&format=json`
          );
          const data = await res.json();

          if (data.length > 0) {
            locs[a.region] = {
              lat: parseFloat(data[0].lat),
              lon: parseFloat(data[0].lon),
            };
          }
        } catch (err) {
          console.log("Location error:", err);
        }
      }

      setLocations(locs);
    };

    if (alerts.length > 0) loadLocations();
  }, [alerts]);

  // ---------- LOADER ----------
  if (loading) return <Loader />;

  // ---------- NO ALERT AVAILABLE ----------
  if (alerts.length === 0) {
    return (
      <div className="min-h-screen pt-28 bg-gradient-to-r from-[#020617] via-[#0a0f24] to-[#020617] text-white flex flex-col items-center justify-center">

        {/* No Alert Logo */}
        <FaExclamationTriangle className="text-6xl text-green-400 mb-6 animate-pulse" />

        <h2 className="text-4xl font-bold text-blue-400 mb-2">
          No Alerts Right Now
        </h2>

        <p className="text-gray-300 text-lg">
          India is currently safe from major disasters.
        </p>
      </div>
    );
  }

  // ---------- MAIN UI ----------
  return (
    <>
      <CustomCursor />

      <div className="min-h-screen pt-28 pb-16 px-4 lg:px-10 bg-gradient-to-b from-black via-blue-950 to-black text-white">
        {/* Glow Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,102,255,0.25)_0%,transparent_70%)] pointer-events-none"></div>

        {/* Title */}
        <div className="text-center mb-14 relative z-10">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-blue-200 text-transparent bg-clip-text">
            India Live <span className="text-blue-500">Alerts</span>
          </h1>
          <p className="text-gray-300 text-lg">Real-time disaster alerts across India</p>

          {/* Toggle Satellite */}
          <button
            className="mt-4 px-4 py-2 bg-blue-700 hover:bg-blue-900 rounded-full text-white"
            onClick={() => setSatelliteView(!satelliteView)}
          >
            {satelliteView ? "Normal View" : "Satellite View"}
          </button>
        </div>

        {/* Alert Cards */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
          {alerts.map((alert, index) => {
            const pos = locations[alert.region];

            return (
              <div
                key={index}
                className="backdrop-blur-xl bg-white/10 border border-blue-700/40 rounded-2xl shadow-xl overflow-hidden hover:shadow-blue-900/40 hover:scale-[1.01] transition-all duration-300"
              >
                {/* Header */}
                <div className="p-6">
                  <h2 className="text-xl font-bold text-blue-300">{alert.region}</h2>
                  <p className="text-gray-400 text-sm">{alert.type}</p>
                </div>

                {/* Details */}
                <div className="px-6 grid grid-cols-2 gap-4">
                  <div className="bg-black/40 p-4 rounded-xl flex space-x-3 border border-blue-600/20">
                    <FaExclamationTriangle className="text-red-500 text-xl" />
                    <div>
                      <p className="text-xs text-gray-400">Severity</p>
                      <p className="font-semibold text-white text-lg">{alert.severity}</p>
                    </div>
                  </div>

                  <div className="bg-black/40 p-4 rounded-xl border border-blue-600/20">
                    <p className="text-xs text-gray-400">Event Time</p>
                    <p className="font-semibold text-white text-lg">{alert.time}</p>
                  </div>
                </div>

                {/* Label */}
                <div className="px-6 mt-4">
                  <span
                    className={`px-4 py-2 rounded-full text-xs font-semibold ${
                      alert.type === "Earthquake" ? "bg-red-600" : "bg-blue-600"
                    } text-white`}
                  >
                    {alert.type}
                  </span>
                </div>

                {/* Map */}
                <div className="mt-6">
                  {pos ? (
                    <MapContainer
                      center={[pos.lat, pos.lon]}
                      zoom={7}
                      scrollWheelZoom={false}
                      style={{ height: "240px", width: "100%" }}
                    >
                      <TileLayer
                        url={
                          satelliteView
                            ? "https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"
                            : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        }
                        subdomains={satelliteView ? ["mt1", "mt2", "mt3"] : []}
                      />
                      <Marker position={[pos.lat, pos.lon]} icon={markerIcon}>
                        <Popup>
                          {alert.region} <br /> {alert.type} Alert
                        </Popup>
                      </Marker>
                    </MapContainer>
                  ) : (
                    <div className="h-40 flex items-center justify-center text-gray-500 text-sm">
                      <FaMapMarkerAlt className="mr-2" /> Locating...
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-blue-600/20 bg-black/20">
                  <p className="text-gray-400 text-sm">
                    <FaCompass className="inline mr-1" /> Auto-located via
                    OpenStreetMap India
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default LiveAlert;
