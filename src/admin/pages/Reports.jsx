
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../component/AdminNavbar";
import { FileText } from "lucide-react";

const Reports = () => {
  const navigate = useNavigate();

  const reports = [
    {
      title: "Hematology",
      description: "CBC, Serology, Urine, Stool and other tests",
      path: "/admin/reports/hematology",
    },
    {
      title: "Biochemistry",
      description: "Biochemistry test reports",
      path: "/admin/reports/biochemistry",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNavbar />

      <main className="max-w-7xl mx-auto p-5 sm:p-7">
        <h1 className="text-2xl font-bold text-gray-800">
          Laboratory Reports
        </h1>

        <p className="text-gray-500 mt-1 mb-7">
          Select a report category
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reports.map((report) => (
            <button
              key={report.title}
              onClick={() => navigate(report.path)}
              className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md hover:border-red-400 transition text-left"
            >
              <div className="bg-red-50 text-red-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <FileText size={28} />
              </div>

              <h2 className="text-xl font-bold text-gray-800">
                {report.title}
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                {report.description}
              </p>

              <p className="text-red-600 font-semibold mt-5">
                Open Report →
              </p>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Reports;
