
import { UserRound, LogOut, FlaskConical } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CustomerDashboard = () => {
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
              Customer Dashboard
            </p>
          </div>

          <button
            onClick={() => navigate("/")}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

        <div className="mt-10 bg-white rounded-2xl p-8 shadow-sm">

          <UserRound size={45} className="text-blue-600" />

          <h2 className="text-3xl font-bold text-slate-800 mt-4">
            Welcome, Customer!
          </h2>

          <p className="text-slate-500 mt-2">
            Manage your appointments and laboratory reports.
          </p>

          <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-2">
            <FlaskConical size={19} />
            Book a Test
          </button>

        </div>

      </div>
    </div>
  );
};

export default CustomerDashboard;
