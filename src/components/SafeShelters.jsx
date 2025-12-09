import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import CustomCursor from "../sections/CustomCursor";
import L from "leaflet";

// ---------------- Shelters List ----------------
const allShelters = [
  {
    name: "Govt. High School Shelter",
    latitude: 17.385,
    longitude: 78.4867,
    area: "Hyderabad, Telangana",
  },
  {
    name: "Community Hall, Bhubaneswar",
    latitude: 20.2961,
    longitude: 85.8245,
    area: "Bhubaneswar, Odisha",
  },
  {
    name: "Flood Relief Center, Patna",
    latitude: 25.5941,
    longitude: 85.1376,
    area: "Patna, Bihar",
  },
  {
    name: "Primary School Evacuation Point",
    latitude: 28.7041,
    longitude: 77.1025,
    area: "Delhi",
  },

  // 10 NEW shelters:
  {
    name: "Cyclone Relief Center, Chennai",
    latitude: 13.0827,
    longitude: 80.2707,
    area: "Chennai, Tamil Nadu",
  },
  {
    name: "Disaster Management Shelter, Kochi",
    latitude: 9.9312,
    longitude: 76.2673,
    area: "Kochi, Kerala",
  },
  {
    name: "Community Evacuation Center, Mumbai",
    latitude: 19.076,
    longitude: 72.8777,
    area: "Mumbai, Maharashtra",
  },
  {
    name: "Relief Camp, Jaipur",
    latitude: 26.9124,
    longitude: 75.7873,
    area: "Jaipur, Rajasthan",
  },
  {
    name: "Community Hall Shelter, Ahmedabad",
    latitude: 23.0225,
    longitude: 72.5714,
    area: "Ahmedabad, Gujarat",
  },
  {
    name: "Rescue Shelter, Lucknow",
    latitude: 26.8467,
    longitude: 80.9462,
    area: "Lucknow, Uttar Pradesh",
  },
  {
    name: "Emergency Camp, Kolkata",
    latitude: 22.5726,
    longitude: 88.3639,
    area: "Kolkata, West Bengal",
  },
  {
    name: "Relief Camp, Guwahati",
    latitude: 26.1445,
    longitude: 91.7362,
    area: "Guwahati, Assam",
  },
  {
    name: "Evacuation Point, Indore",
    latitude: 22.7196,
    longitude: 75.8577,
    area: "Indore, Madhya Pradesh",
  },
  {
    name: "Public School Emergency Shelter, Pune",
    latitude: 18.5204,
    longitude: 73.8567,
    area: "Pune, Maharashtra",
  },
];

// ---------------- Map Icon ----------------
const shelterIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.freepik.com/512/5973/5973800.png",
  iconSize: [32, 32],
});

// ---------------- Main Component ----------------
const SafeShelters = () => {
  const [search, setSearch] = useState("");

  const filteredShelters = allShelters.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.area.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="min-h-screen px-6 lg:px-20 py-10 bg-gradient-to-r
      from-[#020617] via-[#0a0f24] to-[#020617] text-white"
    >
      <CustomCursor />

      {/* Header */}
      <h1 className="text-3xl lg:text-4xl font-bold mb-4 text-center">
        🏠 Safe Shelters Nearby
      </h1>
      <p className="text-gray-300 text-center mb-8 text-lg">
        Find registered safe shelters during disasters or emergencies across India.
      </p>

      {/* Search Bar */}
      <div className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="Search by city or shelter name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-xl px-4 py-3 rounded-xl
          bg-[#0f172a] border border-gray-700 text-white
          focus:outline-none focus:border-blue-500 transition"
        />
      </div>

      {/* Shelter Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
        {filteredShelters.map((shelter, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-[#111827] border border-gray-800
            shadow-lg hover:shadow-blue-500/30 hover:border-blue-400
            transition transform hover:-translate-y-1"
          >
            <h2 className="text-xl font-semibold text-white mb-1">
              {shelter.name}
            </h2>
            <p className="text-gray-400 mb-2">{shelter.area}</p>
            <p className="text-sm text-gray-500">
              📍 Lat: {shelter.latitude}, Lon: {shelter.longitude}
            </p>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${shelter.latitude},${shelter.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-blue-400 hover:underline"
            >
              View on Google Maps →
            </a>
          </div>
        ))}
      </div>

      {/* Map Section */}
      <h2 className="text-3xl font-bold mb-6 text-center">🗺️ Shelter Locations Map</h2>

      <div className="h-[500px] rounded-2xl overflow-hidden shadow-xl border border-gray-800 flex justify-center">
        <MapContainer
          center={[22.9734, 78.6569]} // Center of India
          zoom={5}
          scrollWheelZoom={true}
          className="h-full w-full lg:w-[80vw]"
        >
          <TileLayer
            attribution="© OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {allShelters.map((shelter, index) => (
            <Marker
              key={index}
              position={[shelter.latitude, shelter.longitude]}
              icon={shelterIcon}
            >
              <Popup>
                <strong>{shelter.name}</strong>
                <br />
                {shelter.area}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default SafeShelters;
