
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FlaskConical, UserRound, Mail, LockKeyhole } from "lucide-react";

const CustomerRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("customers") || "[]");

    const existingUser = users.find(
      (user) => user.email === formData.email.toLowerCase()
    );

    if (existingUser) {
      alert("Account already exists. Please login.");
      return;
    }

    const newUser = {
      name: formData.name,
      email: formData.email.toLowerCase(),
      password: formData.password
    };

    users.push(newUser);

    localStorage.setItem("customers", JSON.stringify(users));

    alert("Registration successful! Please login.");

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

      <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl">

        <div className="flex justify-center mb-5">
          <div className="bg-blue-600 text-white p-4 rounded-2xl">
            <FlaskConical size={30} />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center text-slate-800">
          Create Account
        </h2>

        <p className="text-center text-slate-500 mt-2">
          Register with Divine Patho Lab
        </p>

        <form onSubmit={handleRegister} className="mt-8 space-y-5">

          <div>
            <label className="block font-semibold text-sm mb-2">
              Full Name
            </label>

            <div className="relative">
              <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border rounded-xl py-3 pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-sm mb-2">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border rounded-xl py-3 pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-sm mb-2">
              Password
            </label>

            <div className="relative">
              <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

              <input
                type="password"
                name="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                required
                className="w-full border rounded-xl py-3 pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-sm mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              minLength={6}
              required
              className="w-full border rounded-xl py-3 px-4 outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default CustomerRegister;
