import React, { useState } from "react";
import { FaArrowDown, FaFirstAid, FaChevronDown, FaChevronUp, FaArrowUp } from "react-icons/fa";

const firstAidTips = [
  {
    title: "Bleeding",
    description:
      "Apply firm pressure with a clean cloth to stop bleeding. Elevate the wounded part if possible and seek medical help if bleeding doesn’t stop.",
    icon: "🩸",
  },
  {
    title: "Burns",
    description:
      "Cool the burn with clean running water for at least 10 minutes. Do not apply ice or butter. Cover with a sterile gauze.",
    icon: "🔥",
  },
  {
    title: "Fractures",
    description:
      "Immobilize the affected area. Do not try to straighten the bone. Apply a splint if trained and wait for emergency services.",
    icon: "🦴",
  },
  {
    title: "CPR (Cardiopulmonary Resuscitation)",
    description:
      "Check for response and breathing. Begin chest compressions: 30 compressions followed by 2 rescue breaths. Continue until help arrives.",
    icon: "❤️",
  },
  {
    title: "Choking",
    description:
      "Ask the person to cough. If they can’t, deliver 5 back blows followed by 5 abdominal thrusts (Heimlich maneuver).",
    icon: "😮‍💨",
  },
  {
    title: "Electric Shock",
    description:
      "Turn off the source of electricity if possible. Do not touch the person directly. Call emergency services and begin CPR if needed.",
    icon: "⚡",
  },
  {
    title: "Snake Bite",
    description:
      "Keep the person calm and still. Do not cut or suck the wound. Immobilize the limb and seek immediate medical attention.",
    icon: "🐍",
  },
  {
    title: "Fainting",
    description:
      "Lay the person flat on their back. Loosen tight clothing. If unresponsive after 1 minute, call for help.",
    icon: "💫",
  },
];

const FirstAidGuide = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleTip = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-blue-950 to-black text-white px-6 py-12 pt-30">
      {/* Header Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold flex justify-center items-center gap-2 text-blue-500">
          <FaFirstAid className="text-red-500" /> First Aid <span className="text-white">Guide</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto mt-3 text-sm sm:text-base">
          Quick and reliable steps to handle common emergencies safely. Always prioritize professional help.
        </p>
      </div>

      {/* Tips Section */}
      <div className="max-w-3xl mx-auto space-y-4">
        {firstAidTips.map((tip, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-xl shadow-lg border border-gray-700 hover:border-blue-600 transition-all overflow-hidden"
          >
            <button
              className="w-full flex justify-between items-center px-5 py-4 text-left focus:outline-none"
              onClick={() => toggleTip(index)}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{tip.icon}</span>
                <h2 className="text-lg font-semibold">{tip.title}</h2>
              </div>
              {openIndex === index ? (
                <FaChevronUp className="text-blue-400" />
              ) : (
                <FaChevronDown className="text-gray-400" />
              )}
            </button>

            {/* Expandable Content */}
            {openIndex === index && (
              <div className="px-6 pb-4 text-gray-300 text-sm border-t border-gray-700 animate-fadeIn">
                {tip.description}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-800 text-white p-3 rounded-full shadow-lg transition-all"
      >
        <FaArrowUp />
      </button>

      {/* Decorative Divider */}
      <div className="text-center mt-12 text-gray-500 text-sm">
        Stay safe. Stay calm. Act smart. 💙
      </div>

      {/* Simple animation keyframe */}
      <style>
        {`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in-out;
        }
      `}
      </style>
    </div>
  );
};

export default FirstAidGuide;
