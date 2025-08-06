import { useState } from "react";
import api from "../api"; 
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      form.role === "admin" &&
      !form.email.toLowerCase().endsWith("@company.in")
    ) {
      alert(
        "Admin accounts must use a company email ending with '@company.in'"
      );
      return;
    }
    try {
      const { data } = await api.post("/api/auth/register", form);

      localStorage.setItem("token", data.token);
      api.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
      navigate("/apply");
    } catch (err) {
      const msg = err.response?.data?.message || err.message;
      alert(`Registration failed: ${msg}`);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-amber-50">
      <div className="w-full max-w-md p-8 bg-white/30 rounded-md shadow-xl justify-center">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col p-6 space-y-4"
        >
          <h2 className="mb-4 text-3xl font-bold font-montserrat text-gray-800">
            Create an Account
          </h2>
          <label className="flex flex-col">
            <span className="font-montserrat mb-1 text-gray-700">Username:</span>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-900"
            />
          </label>
          <label className="flex flex-col">
            <span className="font-montserrat mb-1 text-gray-700">Email:</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-900"
            />
          </label>
          <label className="flex flex-col">
            <span className="font-montserrat mb-1 text-gray-700">Password:</span>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-900"
            />
          </label>
          <label className="flex flex-col">
            <span className="font-montserrat mb-1 text-gray-700">Role</span>
            <select name="role" value={form.role} onChange={handleChange} className="font-montserrat border border-gray-300 rounded p-2 focus:ring-2 focus:ring-red-900">
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <button type="submit" className="bg-red-950 opacity-80 text-white font-bold py-2 px-4 rounded-full shadow-xl drop-shadow-xl hover:shadow-lg drop-shadow-xl transition-shadow">Register</button>
          <p className="text-sm text-center text-gray-600">
            Already have an account? <a href="/login" className="text-blue-600 underline">Login</a>
          </p>
        </form>
      </div>
    </div>
  );
}
