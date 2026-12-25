import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  FlaskConical,
  ShieldCheck,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

const Login = () => {
  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const ADMIN_EMAIL = "pratyushnanda888@gmail.com";
  const ADMIN_PASSWORD = "12345678";

  const handleLogin = () => {

    if (role === "admin") {
      if (email.toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        localStorage.setItem(
          "currentUser",
          JSON.stringify({
            email: ADMIN_EMAIL,
            role: "admin",
          }),
        );

        navigate("/admin/dashboard");
      } else {
        alert("Invalid admin credentials");
      }

      return;
    }

    const users = JSON.parse(localStorage.getItem("customers") || "[]");

    const customer = users.find(
      (user) =>
        user.email === email.toLowerCase() && user.password === password,
    );

    if (customer) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          name: customer.name,
          email: customer.email,
          role: "customer",
        }),
      );

      navigate("/customer/dashboard");
    } else {
      alert("Account not found or incorrect password. Please register first.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-blue-700 to-cyan-500 p-10 text-white">
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-xl">
                <FlaskConical size={30} />
              </div>

              <h1 className="text-2xl font-bold">Divine Patho Lab</h1>
            </div>

            <h2 className="text-4xl font-bold mt-20 leading-tight">
              Your Health,
              <br />
              Our Priority.
            </h2>

            <p className="mt-5 text-blue-100 leading-7">
              Experience reliable diagnostic services, secure report management
              and convenient online laboratory booking.
            </p>
          </div>

          <div className="border-t border-white/30 pt-5 text-sm text-blue-100">
            Trusted Diagnostic Services | Divine Patho Lab
          </div>
        </div>

        <div className="p-7 sm:p-10 md:p-12">
          <div className="flex items-center gap-3 md:hidden mb-8">
            <div className="bg-blue-600 text-white p-3 rounded-xl">
              <FlaskConical size={25} />
            </div>

            <h1 className="text-xl font-bold text-slate-800">
              Divine Patho Lab
            </h1>
          </div>

          <div>
            <p className="text-blue-600 font-semibold text-sm">WELCOME BACK</p>

            <h2 className="text-3xl font-bold text-slate-800 mt-2">
              Login to your account
            </h2>

            <p className="text-slate-500 mt-2">
              Select your account type to continue.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-8">
            <button
              type="button"
              onClick={() => setRole("customer")}
              className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition ${
                role === "customer"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 text-slate-500 hover:border-blue-300"
              }`}
            >
              <UserRound size={25} />
              <span className="font-semibold">Customer</span>
            </button>

            <button
              type="button"
              onClick={() => setRole("admin")}
              className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition ${
                role === "admin"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 text-slate-500 hover:border-blue-300"
              }`}
            >
              <ShieldCheck size={25} />
              <span className="font-semibold">Admin</span>
            </button>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  
                  required
                  className="w-full border border-slate-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full border border-slate-200 rounded-xl py-3 pl-12 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              Login as {role === "admin" ? "Admin" : "Customer"}
              <ArrowRight size={19} />
            </button>
          </form>

          {role === "customer" && (
            <p className="text-center text-sm text-slate-500 mt-6">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-blue-600 font-semibold hover:underline"
              >
                Register
              </Link>
            </p>
          )}

          {role === "admin" && (
            <p className="text-center text-xs text-slate-400 mt-6">
              Authorized laboratory administrators only.
            </p>
          )}

          <p className="text-center text-xs text-slate-400 mt-8">
            © 2026 Divine Patho Lab. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
