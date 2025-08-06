import { useState } from "react";
import api from "../api"; 
import { useNavigate } from "react-router-dom";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [hasApplied, setHasApplied] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const  response = await api.post("/api/auth/login", form);
      const { token, user } = response.data;
      localStorage.setItem("token", token);
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      if (user.role === "admin") {
        navigate("/admin" , { replace: true });
        return;
      } try {
        await api.get("/api/applicants/me");
        setHasApplied(true);
      } catch (err) {
        if (err.response?.status === 404) {
            return navigate("/apply" , { replace: true });
        }
        console.error("Unexpected error fetching applicants:", err);
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  if (hasApplied) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-amber-50">
        <div className="w-full max-w-md p-8 bg-white/30 rounded-md shadow-xl text-center space-y-4">
          <CheckCircleIcon className="mx-auto w-12 h-12 text-green-600" />
          <h2 className="text-3xl font-bold font-montserrat text-gray-800">
            You have already applied!
          </h2>
          <p className="text-gray-700">
            Thank you for your interest. We will review your application soon.
          </p>
          <button
            onClick={() => navigate("/", { replace: true })}
            className="mt-6 bg-red-900 text-white font-bold py-2 px-4 rounded-full shadow-xl hover:shadow-lg transition-shadow"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-amber-50">
      <div className="w-full max-w-md p-8 bg-white/30 rounded-md shadow-xl justify-center">
        <form onSubmit={handleSubmit} className="flex flex-col p-6 space-y-4">
          <h2 className="mb-4 text-3xl font-bold font-montserrat text-gray-800">
            Login
          </h2>
          <label className="flex flex-col">
            Email:
            <input
              type="email"
              name="email"
              onChange={handleChange}
              required
              className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-900"
            />
          </label>
          <label className="flex flex-col">
            Password:
            <input
              type="password"
              name="password"
              onChange={handleChange}
              required
              className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-900"
            />
          </label>
          <button
            type="submit"
            className="bg-red-950 opacity-80 text-white font-bold py-2 px-4 mt-2 rounded-full shadow-xl drop-shadow-xl hover:shadow-lg drop-shadow-xl transition-shadow"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
