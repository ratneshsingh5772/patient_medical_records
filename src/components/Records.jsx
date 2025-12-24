import React from "react";
import PropTypes from "prop-types";

function Records({ record, onNext }) {
  if (!record) return null;

  // Helper to format timestamp to DD/MM/YYYY
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const d = String(date.getDate()).padStart(2, '0');
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const y = date.getFullYear();
    return `${d}/${m}/${y}`;
  };

  // The patient details (Name, DOB, Height) are inside the first data entry
  const firstEntry = record?.data?.[0];

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200 w-full">
      <div className="bg-linear-to-r from-blue-600 to-purple-600 px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-bold text-white">{firstEntry?.userName || ""}</h4>
            <div className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0 mt-2">
              <p className="text-blue-100">
                <span className="font-semibold">DOB:</span> {firstEntry?.userDob || ""}
              </p>
              <p className="text-blue-100">
                <span className="font-semibold">Height:</span> {firstEntry?.meta?.height || ""} cm
              </p>
            </div>
          </div>
          <button
            className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border border-blue-200"
            data-testid="next-btn"
            onClick={onNext}
          >
            Next Record →
          </button>
        </div>
      </div>

      <div className="p-8">
        <h3 className="text-xl font-bold text-slate-800 mb-6">Medical Records</h3>
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-linear-to-r from-slate-100 to-slate-200">
                <th className="border border-slate-300 px-6 py-4 text-left font-bold text-slate-700 rounded-tl-xl">#</th>
                <th className="border border-slate-300 px-6 py-4 text-left font-bold text-slate-700">Date</th>
                <th className="border border-slate-300 px-6 py-4 text-left font-bold text-slate-700">Diagnosis</th>
                <th className="border border-slate-300 px-6 py-4 text-left font-bold text-slate-700">Weight</th>
                <th className="border border-slate-300 px-6 py-4 text-left font-bold text-slate-700 rounded-tr-xl">Doctor</th>
              </tr>
            </thead>
            <tbody>
              {record?.data?.map((entry, index) => (
                <tr key={entry.timestamp} className="hover:bg-slate-50 transition-colors duration-200">
                  <td className="border border-slate-300 px-6 py-4 text-slate-600 font-medium">{index + 1}</td>
                  <td className="border border-slate-300 px-6 py-4 text-slate-700">{formatDate(entry.timestamp)}</td>
                  <td className="border border-slate-300 px-6 py-4 text-slate-700">{entry.diagnosis.name}</td>
                  <td className="border border-slate-300 px-6 py-4 text-slate-700">{entry.meta.weight} kg</td>
                  <td className="border border-slate-300 px-6 py-4 text-slate-700">{entry.doctor.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

Records.propTypes = {
  record: PropTypes.shape({
    data: PropTypes.arrayOf(
      PropTypes.shape({
        timestamp: PropTypes.number.isRequired,
        userName: PropTypes.string,
        userDob: PropTypes.string,
        meta: PropTypes.shape({
          height: PropTypes.number,
          weight: PropTypes.number,
        }),
        diagnosis: PropTypes.shape({
          name: PropTypes.string.isRequired,
        }).isRequired,
        doctor: PropTypes.shape({
          name: PropTypes.string.isRequired,
        }).isRequired,
      })
    ),
  }),
  onNext: PropTypes.func.isRequired,
};

export default Records;