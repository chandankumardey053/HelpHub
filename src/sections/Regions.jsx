// // for outside india api

// import React, { useEffect, useState } from "react";
// import {
//   FaExclamationTriangle,
//   FaMapMarkerAlt,
//   FaCompass,
// } from "react-icons/fa";

// import Loader from "../components/Loader";
// import CustomCursor from "./CustomCursor";

// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import L from "leaflet";

// const markerIcon = new L.Icon({
//   iconUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
//   iconSize: [25, 41],
// });

// const Regions = () => {
//   const [regions, setRegions] = useState([]);
//   const [locations, setLocations] = useState({});

//   // Fetch flood monitoring data
//   useEffect(() => {
//     fetch(`https://environment.data.gov.uk/flood-monitoring/id/floods`)
//       .then((res) => res.json())
//       .then((data) => {
//         setRegions(data.items || []);
//       })
//       .catch((err) => console.log("API Error:", err));
//   }, []);

//   // Fetch location coordinates
//   useEffect(() => {
//     const fetchLocations = async () => {
//       const locs = {};

//       for (const region of regions) {
//         const county = region?.floodArea?.county;
//         if (!county) continue;

//         try {
//           let res = await fetch(
//             `https://nominatim.openstreetmap.org/search?q=${county}&format=json`
//           );
//           let data = await res.json();
//           if (data.length > 0) {
//             locs[county] = {
//               lat: parseFloat(data[0].lat),
//               lon: parseFloat(data[0].lon),
//             };
//           }
//         } catch (err) {
//           console.log("Location Fetch Error:", err);
//         }
//       }

//       setLocations(locs);
//     };

//     if (regions.length > 0) fetchLocations();
//   }, [regions]);

//   return (
//     <>
//       <CustomCursor />

//       {regions.length === 0 ? (
//         <Loader />
//       ) : (
//         <div className="min-h-screen pt-28 pb-16 px-4 lg:px-10 
//           bg-gradient-to-b from-black via-blue-950 to-black text-white">

//           {/* Blue Glow Background */}
//           <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,102,255,0.25)_0%,transparent_70%)] pointer-events-none"></div>

//           {/* Title */}
//           <div className="text-center mb-14 relative z-10">
//             <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-blue-200 text-transparent bg-clip-text">
//               Global Disaster <span className="text-blue-500">Regions</span>
//             </h1>
//             <p className="text-gray-300 text-lg">
//               Live satellite tracking, alerts & environmental insights
//             </p>
//           </div>

//           {/* Card Grid */}
//           <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
//             {regions.map((region, index) => {
//               const county = region?.floodArea?.county;
//               const pos = locations[county];

//               return (
//                 <div
//                   key={index}
//                   className="backdrop-blur-xl bg-white/10 border border-blue-700/40
//                     rounded-2xl shadow-xl overflow-hidden 
//                     hover:shadow-blue-900/40 hover:scale-[1.01]
//                     transition-all duration-300"
//                 >
//                   {/* Header */}
//                   <div className="p-6">
//                     <h2 className="text-xl font-bold text-blue-300">
//                       {county || "Unknown Region"}
//                     </h2>
//                     <p className="text-gray-400 text-sm">
//                       {region.timeMessageChanged}
//                     </p>
//                   </div>

//                   {/* Stats */}
//                   <div className="px-6 grid grid-cols-2 gap-4">
//                     {/* Alerts */}
//                     <div className="bg-black/40 p-4 rounded-xl flex space-x-3 border border-blue-600/20">
//                       <FaExclamationTriangle className="text-red-500 text-xl" />
//                       <div>
//                         <p className="text-xs text-gray-400">Severity Level</p>
//                         <p className="font-semibold text-white text-lg">
//                           {region.severityLevel}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Station ID */}
//                     <div className="bg-black/40 p-4 rounded-xl border border-blue-600/20">
//                       <p className="text-xs text-gray-400">Station ID</p>
//                       <p className="font-semibold text-white text-lg">
//                         {region.floodAreaID}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Severity Badge */}
//                   <div className="px-6 mt-4">
//                     <span
//                       className={`px-4 py-2 rounded-full text-xs font-semibold ${
//                         region.severity === "Flood warning"
//                           ? "bg-yellow-300 text-black"
//                           : region.severity === "Warning no longer in force"
//                           ? "bg-red-600 text-white"
//                           : "bg-blue-600 text-white"
//                       }`}
//                     >
//                       {region.severity}
//                     </span>
//                   </div>

//                   {/* Satellite Map */}
//                   <div className="mt-6">
//                     {pos ? (
//                       <MapContainer
//                         center={[pos.lat, pos.lon]}
//                         zoom={8}
//                         scrollWheelZoom={false}
//                         style={{ height: "240px", width: "100%" }}
//                       >
//                         <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

//                         <Marker position={[pos.lat, pos.lon]} icon={markerIcon}>
//                           <Popup>
//                             {county} <br /> Region Location
//                           </Popup>
//                         </Marker>
//                       </MapContainer>
//                     ) : (
//                       <div className="h-40 flex items-center justify-center text-gray-500 text-sm">
//                         <FaMapMarkerAlt className="mr-2" />
//                         Fetching satellite location...
//                       </div>
//                     )}
//                   </div>

//                   {/* Footer */}
//                   <div className="p-6 border-t border-blue-600/20 bg-black/20">
//                     <p className="text-gray-400 text-sm">
//                       <FaCompass className="inline mr-1" />
//                       Auto-fetched via OpenStreetMap
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Regions;




// for india api
import React, { useEffect, useState } from "react";
import {
  FaExclamationTriangle,
  FaMapMarkerAlt,
  FaCompass,
} from "react-icons/fa";

import Loader from "../components/Loader";
import CustomCursor from "./CustomCursor";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconSize: [25, 41],
});

const RegionsIndia = () => {
  const [regions, setRegions] = useState([]);
  const [locations, setLocations] = useState({});

  // 🇮🇳 Fetch India Earthquakes + Flood Alerts Combined
  useEffect(() => {
    const fetchIndianData = async () => {
      try {
        const eq = await fetch("https://api.piyushacharya.me/earthquakes");
        const eqData = await eq.json();
        const earthquakes = eqData?.data || [];

        const fl = await fetch(
          "https://api.reliefweb.int/v1/disasters?profile=full&filter[field]=country&filter[value]=India"
        );
        const flData = await fl.json();
        const floods =
          flData?.data?.filter((e) => e.fields?.type === "Flood") || [];

        const formatted = [
          ...earthquakes.map((e) => ({
            type: "Earthquake",
            region: e.place,
            severity:
              e.magnitude >= 6 ? "Major" : e.magnitude >= 4 ? "Moderate" : "Minor",
            time: e.time,
            locationName: e.place,
          })),
          ...floods.map((f) => ({
            type: "Flood",
            region: f.fields?.name,
            severity: f.fields?.status,
            time: f.fields?.date?.created,
            locationName: f.fields?.country || "India",
          })),
        ];

        setRegions(formatted);
      } catch (err) {
        console.error("Indian region API error:", err);
      }
    };

    fetchIndianData();
  }, []);

  // Fetch coordinates for each region
  useEffect(() => {
    const fetchLocations = async () => {
      const locs = {};

      for (const r of regions) {
        if (!r.region) continue;

        try {
          let res = await fetch(
            `https://nominatim.openstreetmap.org/search?q=${r.region}, India&format=json`
          );
          let data = await res.json();

          if (data.length > 0) {
            locs[r.region] = {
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

    if (regions.length > 0) fetchLocations();
  }, [regions]);

  return (
    <>
      <CustomCursor />

      {/* ❗ No Alerts / Empty State */}
      {regions.length === 0 ? (
        <div className="min-h-screen pt-28 flex flex-col items-center justify-center text-center text-white bg-black pt-28 pb-16 px-4 lg:px-10
  bg-gradient-to-r from-[#020617] via-[#0a0f24] to-[#020617] text-white">
          <FaExclamationTriangle className="text-5xl text-green-400 mb-4 animate-pulse" />
          <h2 className="text-3xl font-bold">No Alerts Right Now</h2>
          <p className="text-gray-400 mt-2 text-lg">
            India is safe at the moment. No active earthquake or flood alerts.
          </p>
        </div>
      ) : (
        <div
          className="
            min-h-screen pt-28 pb-16 px-4 lg:px-10 
            bg-gradient-to-r from-[#020617] via-[#0a0f24] to-[#020617] 
            text-white
          "
        >
          {/* Glow Background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,102,255,0.10)_0%,transparent_80%)] pointer-events-none"></div>

          {/* Title */}
          <div className="text-center mb-14 relative z-10">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-blue-200 text-transparent bg-clip-text">
              India Disaster <span className="text-blue-500">Regions</span>
            </h1>
            <p className="text-gray-300 text-lg">
              Live earthquake & flood alerts across India
            </p>
          </div>

          {/* Grid */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
            {regions.map((region, index) => {
              const pos = locations[region.region];

              return (
                <div
                  key={index}
                  className="backdrop-blur-xl bg-white/10 border border-blue-700/40
                    rounded-2xl shadow-xl overflow-hidden 
                    hover:shadow-blue-900/40 hover:scale-[1.01]
                    transition-all duration-300"
                >
                  {/* Header */}
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-blue-300">
                      {region.region}
                    </h2>
                    <p className="text-gray-400 text-sm">{region.type}</p>
                  </div>

                  {/* Stats */}
                  <div className="px-6 grid grid-cols-2 gap-4">
                    <div className="bg-black/40 p-4 rounded-xl flex space-x-3 border border-blue-600/20">
                      <FaExclamationTriangle className="text-red-500 text-xl" />
                      <div>
                        <p className="text-xs text-gray-400">Severity</p>
                        <p className="font-semibold text-white text-lg">
                          {region.severity}
                        </p>
                      </div>
                    </div>

                    <div className="bg-black/40 p-4 rounded-xl border border-blue-600/20">
                      <p className="text-xs text-gray-400">Event Type</p>
                      <p className="font-semibold text-white text-lg">
                        {region.type}
                      </p>
                    </div>
                  </div>

                  {/* Severity Label */}
                  <div className="px-6 mt-4">
                    <span
                      className={`px-4 py-2 rounded-full text-xs font-semibold 
                        ${
                          region.type === "Earthquake"
                            ? "bg-red-600 text-white"
                            : "bg-blue-600 text-white"
                        }`}
                    >
                      {region.type}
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
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                        <Marker position={[pos.lat, pos.lon]} icon={markerIcon}>
                          <Popup>
                            {region.region} <br /> {region.type} Alert
                          </Popup>
                        </Marker>
                      </MapContainer>
                    ) : (
                      <div className="h-40 flex items-center justify-center text-gray-500 text-sm">
                        <FaMapMarkerAlt className="mr-2" />
                        Fetching location...
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="p-6 border-t border-blue-600/20 bg-black/20">
                    <p className="text-gray-400 text-sm">
                      <FaCompass className="inline mr-1" />
                      Auto-located via OpenStreetMap (India)
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default RegionsIndia;
