import React from "react";
import PropTypes from "prop-types";
import medical_records from "../medicalRecords";

function Search({ selectedId, setSelectedId, onSearch }) {
  
  const handleChange = (e) => {
    // Safety check
    if (setSelectedId) {
      setSelectedId(e.target.value);
    }
  };

  const handleShow = () => {
    if (!selectedId || selectedId === "0") {
      alert("Please select a patient name");
      return;
    }
    if (onSearch) {
      onSearch();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-slate-200">
      <div className="flex flex-col md:flex-row md:items-center md:space-x-6 space-y-4 md:space-y-0">
        <div className="flex-1">
          <label htmlFor="patient-name" className="block text-sm font-semibold text-slate-700 mb-2">
            Select Patient
          </label>
          <select
            id="patient-name"
            data-testid="patient-name"
            value={selectedId || "0"}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 hover:bg-white transition-all duration-200 text-slate-700"
          >
            <option value="0" disabled className="text-slate-500">
              Choose a patient...
            </option>
            {medical_records.map((record) => (
              <option key={record.id} value={record.id} className="text-slate-700">
                {record.data[0].userName}
              </option>
            ))}
          </select>
        </div>

        <div className="shrink-0">
          <button
            type="submit"
            data-testid="show"
            onClick={handleShow}
            className="w-full md:w-auto px-8 py-3 bg-linear-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border border-green-600"
          >
            📋 Show Records
          </button>
        </div>
      </div>
    </div>
  );
}

Search.propTypes = {
  selectedId: PropTypes.string,
  setSelectedId: PropTypes.func.isRequired,
  onSearch: PropTypes.func.isRequired,
};

export default Search;