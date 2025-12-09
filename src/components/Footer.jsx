import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import logo from "../assets/helphublogo.png"

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-950 via-blue-950 to-gray-950 text-gray-300 shadow-inner border-t border-blue-900/40">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Branding Section */}
        <div>
          <h2 className="text-xl text-blue-400 font-semibold mb-3 flex items-center gap-2 h-12 w-12">
            <img src={logo} alt="Helphub logo" />HelpHub
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Stay prepared with real-time disaster alerts, safe zones, and emergency
            resources. Together, we can save lives through awareness and action.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-blue-400 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-white transition-colors">🏠 Home</a>
            </li>
            <li>
              <a href="/Dashboard" className="hover:text-white transition-colors">🗺️ Live Map</a>
            </li>
            <li>
              <a href="/SafeShelters" className="hover:text-white transition-colors">🏕️ Safe Shelters</a>
            </li>
            <li>
              <a href="/EmergencyService" className="hover:text-white transition-colors">🚑 Emergency Service</a>
            </li>
            <li>
              <a href="/ReportAProblem" className="hover:text-white transition-colors">⚠️ Report a Problem</a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-blue-400 mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li>📧 support@disasteralert.com</li>
            <li>📞 +1 (800) 123-4567</li>
            <li>📍 123 Safety Lane, Secure City</li>
          </ul>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4">
            <a
              href="#"
              className="p-2 bg-blue-900/40 rounded-full hover:bg-blue-600 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="p-2 bg-blue-900/40 rounded-full hover:bg-sky-500 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="p-2 bg-blue-900/40 rounded-full hover:bg-pink-500 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="p-2 bg-blue-900/40 rounded-full hover:bg-blue-700 transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Newsletter Section */}
        <div>
          <h3 className="text-lg font-semibold text-blue-400 mb-3">Stay Updated</h3>
          <p className="text-gray-400 text-sm mb-3">
            Subscribe to get real-time alerts and safety tips directly to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row items-center gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:flex-1 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-900/80 text-gray-200"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-md text-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-blue-900/40 mt-6"></div>

      {/* Bottom Footer */}
      <div className="text-center py-4 text-xs text-gray-500">
        © 2025 DisasterAlert System. All Rights Reserved | Designed for Safety ⚡
      </div>
    </footer>
  );
}

export default Footer;
