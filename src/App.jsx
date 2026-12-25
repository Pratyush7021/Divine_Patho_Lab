
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import CustomerRegister from "./pages/CustomerRegister";

import Reports from "./admin/pages/Reports";
import Hematology from "./admin/pages/Hematology";
import Biochemistry from "./admin/pages/Biochemistry";

import AdminDashboard from "./admin/pages/AdminDashboard";
import Thyrocare from "./admin/pages/Thyrocare";
import Clinic from "./admin/pages/Clinic";
import DrLal from "./admin/pages/DrLal";
import HyPatho from "./admin/pages/HyPatho";

import BookingForm from "./components/BookingForm";
import Features from "./components/Features";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />
      <Features />
      <BookingForm />
      <Footer />
    </div>
  );
};

const CustomerRoute = () => {
  const user = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  return user?.role === "customer"
    ? <Home />
    : <Navigate to="/" replace />;
};

const AdminRoute = ({ children }) => {
  const user = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  return (
    user?.role === "admin" &&
    user.email === "pratyushnanda888@gmail.com"
  )
    ? children
    : <Navigate to="/" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/register"
          element={<CustomerRegister />}
        />

        <Route
          path="/customer/dashboard"
          element={<CustomerRoute />}
        />

        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        {/* Labs */}
        <Route
          path="/admin/clinic"
          element={
            <AdminRoute>
              <Clinic />
            </AdminRoute>
          }
        />

        {/* Franchise Entries */}
        <Route
          path="/admin/thyrocare"
          element={
            <AdminRoute>
              <Thyrocare />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/drlal"
          element={
            <AdminRoute>
              <DrLal />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/hypatho"
          element={
            <AdminRoute>
              <HyPatho />
            </AdminRoute>
          }
        />

        {/* Reports */}
        <Route
          path="/admin/reports"
          element={
            <AdminRoute>
              <Reports />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/reports/hematology"
          element={
            <AdminRoute>
              <Hematology />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/reports/biochemistry"
          element={
            <AdminRoute>
              <Biochemistry />
            </AdminRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
