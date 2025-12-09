import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/helphublogo.png"
import {
  MdMenu,
  MdClose,
  MdOutlineEmergency,
  MdDashboard,
  MdLogin,
  MdOutlineLogout,
  MdOutlineSupportAgent,
  MdReportProblem,
  MdNotificationsActive,
  MdPerson,
  MdHome,
  MdMap,
} from "react-icons/md";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const Nav = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleUserMenu = () => setUserMenu(!userMenu);

  const redirectLogin = () => {
    navigate("/Login");
    setMenuOpen(false);
  };

  const handleHome = () => {
    navigate("/Home");
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-gray-900 via-blue-950 to-gray-900 text-white shadow-xl z-50 border-b border-blue-900/40">
      <div className="flex justify-between items-center px-5 md:px-10 py-4">

        {/* 🌐 Logo Section */}
        <motion.div
          onClick={handleHome}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 cursor-pointer"
        >
          {/* 🪐 Logo Image */}
          <img
            src={logo}
            alt="HelpHub Logo"
            className="w-12 h-12"
          />
          {/* ✨ Stylish Text */}
          <h1 className="text-2xl">
            <span className="text-blue-400">𝑯𝒆𝒍𝒑</span>
            <span className="text-blue-600">𝑯𝒖𝒃</span>
          </h1>
        </motion.div>

        {/* 🖥 Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {[
            { to: "/Home", label: "Home", icon: <MdHome /> },
            { to: "/Regions", label: "Regions", icon: <MdMap /> },
            { to: "/Dashboard", label: "Dashboard", icon: <MdDashboard /> },
            { to: "/ReportAProblem", label: "Report", icon: <MdReportProblem /> },
            { to: "/EmergencyService", label: "Emergency", icon: <MdOutlineEmergency /> },
            { to: "/LiveAlerts", label: "Live Alerts", icon: <MdNotificationsActive /> },
            { to: "/AIChat", label: "AI Chat", icon: <MdOutlineSupportAgent /> },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-sm transition-all duration-300
                 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px]
                 after:bg-blue-400 after:rounded-full after:transition-all after:duration-300
                 ${isActive ? "text-blue-400 after:w-full" : "hover:text-blue-300 hover:after:w-full"}`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* 👤 User Menu */}
        <div className="hidden md:flex items-center gap-4">
          <div className="relative">
            <button
              onClick={toggleUserMenu}
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-3 py-2 rounded-lg transition"
            >
              <MdPerson /> Profile
            </button>

            {userMenu && (
              <div className="absolute right-0 mt-2 w-44 bg-white text-black rounded-lg shadow-lg overflow-hidden animate-slide-down">
                <button
                  onClick={() => navigate("/Profile")}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                >
                  <MdDashboard /> Dashboard
                </button>
                <button
                  onClick={redirectLogin}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                >
                  <MdLogin /> Login
                </button>
                <button
                  onClick={() => toast.success("Logged out")}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                >
                  <MdOutlineLogout /> Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 📱 Mobile Menu Toggle */}
        <div className="md:hidden text-3xl cursor-pointer" onClick={toggleMenu}>
          {menuOpen ? <MdClose /> : <MdMenu />}
        </div>
      </div>

      {/* 📱 Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-gray-900 flex flex-col gap-4 px-6 py-5 border-t border-gray-800 text-white">
          {[
            { to: "/Home", label: "Home", icon: <MdHome /> },
            { to: "/Regions", label: "Regions", icon: <MdMap /> },
            { to: "/Dashboard", label: "Dashboard", icon: <MdDashboard /> },
            { to: "/ReportAProblem", label: "Report", icon: <MdReportProblem /> },
            { to: "/EmergencyService", label: "Emergency", icon: <MdOutlineEmergency /> },
            { to: "/LiveAlerts", label: "Live Alerts", icon: <MdNotificationsActive /> },
            { to: "/AIChat", label: "AI Chat", icon: <MdOutlineSupportAgent /> },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={toggleMenu}
              className={({ isActive }) =>
                `flex items-center gap-2 transition-all ${
                  isActive ? "text-blue-400" : "hover:text-blue-300"
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}

          <button
            onClick={redirectLogin}
            className="bg-blue-500 px-3 py-2 rounded-lg hover:bg-blue-600 transition flex items-center gap-2"
          >
            <MdLogin /> Login
          </button>
        </div>
      )}
    </nav>
  );
};

export default Nav;
