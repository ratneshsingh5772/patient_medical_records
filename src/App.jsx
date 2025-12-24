import React, { useState } from "react";
import Navigation from "./components/Navigation";
import Records from "./components/Records";
import Search from "./components/Search";
import medical_records from "./medicalRecords";

const title = "Patient Medical Records";

const App = () => {
  const [selectedId, setSelectedId] = useState("");
  const [currentRecord, setCurrentRecord] = useState(null);

  const handleSearch = () => {
    const record = medical_records.find((rec) => rec.id.toString() === selectedId);
    if (record) {
      setCurrentRecord(record);
    }
  };

  const handleNext = () => {
    if (!currentRecord) return;

    const currentIndex = medical_records.findIndex((rec) => rec.id === currentRecord.id);
    const nextIndex = (currentIndex + 1) % medical_records.length;
    
    const nextRecord = medical_records[nextIndex];
    setCurrentRecord(nextRecord);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50 flex">
      <Navigation title={title} />
      <main className="ml-72 min-h-screen p-6">
        <Search
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          onSearch={handleSearch}
        />
        {currentRecord && (
          <Records
            record={currentRecord}
            onNext={handleNext}
          />
        )}
        {!currentRecord && (
          <div className="flex items-center justify-center min-h-screen -mx-6 -my-6">
            <div className="text-center max-w-2xl mx-auto px-8">
              <div className="text-8xl mb-8">🏥</div>
              <h2 className="text-4xl font-bold text-slate-700 mb-4">Welcome to Patient Medical Records</h2>
              <p className="text-xl text-slate-500 leading-relaxed">Select a patient from the dropdown above to view their medical records</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
