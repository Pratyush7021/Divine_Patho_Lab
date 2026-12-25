
import { useEffect, useState } from "react";
import AdminNavbar from "../component/AdminNavbar";
import AccountSummary from "../component/AccountSummary";
import LabTable from "../component/LabTable";
import LabEntryForm from "../component/LabEntryForm";
import { getRecords } from "../utils/accounting";

const LabCategoryPage = ({ category, title, labs }) => {
  const [selectedLab, setSelectedLab] = useState(null);
  const [records, setRecords] = useState([]);

  const refreshRecords = () => {
    const allRecords = getRecords();

    setRecords(
      allRecords.filter((item) => item.category === category)
    );
  };

  useEffect(() => {
    refreshRecords();
  }, [category]);

  const handleBack = () => {
    setSelectedLab(null);
    refreshRecords();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNavbar />

      <main className="max-w-7xl mx-auto p-5 sm:p-7 space-y-7">

        <div>
          <p className="text-sm text-gray-500">
            Dashboard / Bookings / {title}
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            {title}
          </h1>

          <p className="text-gray-500 mt-1">
            Manage daily pathology lab credit and payment records.
          </p>
        </div>

        {!selectedLab ? (
          <>
            <AccountSummary records={records} />

            <LabTable
              labs={labs}
              records={records}
              onSelect={setSelectedLab}
            />
          </>
        ) : (
          <LabEntryForm
            key={`${selectedLab.id}-${category}`}
            lab={selectedLab}
            category={category}
            onBack={handleBack}
          />
        )}

      </main>
    </div>
  );
};

export default LabCategoryPage;
