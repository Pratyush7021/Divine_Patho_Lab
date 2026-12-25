
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, Users, FileText, FlaskConical, ArrowRight } from "lucide-react";

import AdminNavbar from "../component/AdminNavbar";
import AccountSummary from "../component/AccountSummary";
import { labCategories } from "../data/labs";
import { getRecords } from "../utils/accounting";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);

  useEffect(() => {
    setRecords(getRecords());
  }, []);

  const labOptions = [
  {
    title: "Patient Details",
    description: "Manage patient information",
    icon: Users,
    path: "/admin/patients",
  },
  {
    title: "Reports",
    description: "Manage patient reports",
    icon: FileText,
    path: "/admin/reports",
  },
];

  const franchiseOptions = [
    {
      title: "Thyrocare",
      description: "Manage Thyrocare accounts",
      icon: FlaskConical,
      path: "/admin/thyrocare",
    },
    {
      title: "Hy Patho Lab",
      description: "Manage Hy Patho accounts",
      icon: FlaskConical,
      path: "/admin/hypatho",
    },
    {
      title: "Dr. Lal",
      description: "Manage Dr. Lal accounts",
      icon: FlaskConical,
      path: "/admin/drlal",
    },
  ];

  const DashboardCard = ({ item }) => {
    const Icon = item.icon;

    return (
      <button
        onClick={() => navigate(item.path)}
        className="group flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-red-300 hover:shadow-md"
      >
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-red-50 p-3 text-red-600">
            <Icon size={26} />
          </div>

          <div>
            <h3 className="font-bold text-gray-800">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {item.description}
            </p>
          </div>
        </div>

        <ArrowRight
          size={20}
          className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-red-600"
        />
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNavbar />

      <main className="mx-auto max-w-7xl space-y-8 p-5 sm:p-7">

        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Welcome to Divine Patho Lab Management System
          </p>
        </div>

        <AccountSummary records={records} />

        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-red-100 p-3 text-red-600">
                <Building2 size={25} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Labs
                </h2>
                <p className="text-sm text-gray-500">
                  Manage clinic, patient details and reports
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {labOptions.map((item) => (
              <DashboardCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-red-100 p-3 text-red-600">
                <FlaskConical size={25} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Franchise Entries
                </h2>
                <p className="text-sm text-gray-500">
                  Manage all franchise laboratory accounts
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {franchiseOptions.map((item) => (
              <DashboardCard key={item.title} item={item} />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
};

export default AdminDashboard;
