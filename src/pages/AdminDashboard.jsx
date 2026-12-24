
import { ShieldCheck, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="max-w-7xl mx-auto">

        <div className="bg-white rounded-2xl p-6 shadow-sm flex justify-between items-center">

          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Divine Patho Lab
            </h1>
            <p className="text-slate-500 mt-1">
              Administrator Dashboard
            </p>
          </div>

          <button
            onClick={() => navigate("/")}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg flex items-center gap-2"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

        <div className="mt-8">
          <ShieldCheck size={45} className="text-blue-600" />

          <h2 className="text-3xl font-bold mt-4 text-slate-800">
            Welcome, Admin!
          </h2>

          <p className="text-slate-500 mt-2">
            Manage your laboratory operations from here.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

          {[
            ["Total Patients", "0"],
            ["Total Bookings", "0"],
            ["Pending Reports", "0"],
            ["Total Revenue", "₹0"]
          ].map(([title, value]) => (
            <div key={title} className="bg-white rounded-2xl p-6 shadow-sm">
              <p className="text-slate-500">{title}</p>
              <h3 className="text-3xl font-bold text-blue-600 mt-3">
                {value}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
