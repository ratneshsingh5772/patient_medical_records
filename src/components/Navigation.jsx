import React from "react";
import PropTypes from "prop-types";

const Navigation = ({ title }) => {
  return (
    <nav className="bg-linear-to-b from-slate-900 to-slate-800 text-white w-72 min-h-screen shadow-2xl border-r border-slate-700">
      <div className="p-6">
        <div className="flex items-center mb-10">
          <div className="w-10 h-10 bg-linear-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
            <span className="text-white font-bold text-lg">🏥</span>
          </div>
          <h1 className="text-xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {title}
          </h1>
        </div>
        <ul className="space-y-3">
          <li>
            <button className="w-full text-left py-3 px-4 text-slate-300 bg-slate-800/50 rounded-xl hover:bg-linear-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
              🏠 Home
            </button>
          </li>
          <li>
            <button className="w-full text-left py-3 px-4 text-slate-300 bg-slate-800/50 rounded-xl hover:bg-linear-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
              👥 Patients
            </button>
          </li>
          <li>
            <button className="w-full text-left py-3 px-4 text-slate-300 bg-slate-800/50 rounded-xl hover:bg-linear-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
              📋 Records
            </button>
          </li>
          <li>
            <button className="w-full text-left py-3 px-4 text-slate-300 bg-slate-800/50 rounded-xl hover:bg-linear-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
              ⚙️ Settings
            </button>
          </li>
        </ul>
      </div>
      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-slate-800/50 rounded-xl p-4 backdrop-blur-sm border border-slate-700">
          <p className="text-xs text-slate-400 text-center">Medical Records System</p>
          <p className="text-xs text-slate-500 text-center mt-1">v2.0</p>
        </div>
      </div>
    </nav>
  );
};

Navigation.propTypes = {
  title: PropTypes.string.isRequired,
};

export default Navigation;