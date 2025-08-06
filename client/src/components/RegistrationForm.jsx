import { useState } from "react";
import api from "../api"; 
import { Link, useNavigate } from "react-router-dom";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

export default function RegistrationForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "intern",
    resumeURL: "",
  });
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/api/applicants", form);
        setShowModal(true);
      if (response.status === 200) {
        navigate("/");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-amber-50">
        <Link to="/">
        <h1 className="text-4xl text-white font-bold mb-12 font-montserrat bg-red-950 opacity-80 rounded-full p-6 mt-12 shadow-xl">
          KaarYaar Portal
        </h1>
        </Link>
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md p-8 bg-white/30 rounded-md shadow-xl space-y-4"
        >
          <h2 className="mb-4 text-3xl font-bold font-montserrat text-gray-800">
            Register
          </h2>
          <label className="flex flex-col">
            Name:
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-900"
            />
          </label>
          <label className="flex flex-col">
            Email:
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
            Role:
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-900"
            >
              <option value="intern">Intern</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
            </select>
          </label>
          <label className="flex flex-col">
            Resume URL:
            <input
              type="url"
              name="resumeURL"
              value={form.resumeURL}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-900"
            />
          </label>
          <button
            type="submit"
            className="bg-red-950 opacity-80 text-white font-bold py-2 px-4 rounded-full shadow-xl drop-shadow-xl hover:shadow-lg drop-shadow-xl transition-shadow w-full"
          >
            Register
          </button>
        </form>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-amber-50 bg-opacity-50">
          <div className="bg-white p-6 rounded-md shadow-xl text-center space-y-4">
            <CheckCircleIcon className="w-12 h-12 text-green-600 mx-auto" />
            <h2 className="text-2xl font-semibold">
              Registration Successful !
            </h2>
            <p>Your application has been submitted successfully!</p>
            <button
              onClick={() => { setShowModal(false); navigate("/"); }}
              className="bg-red-950 text-white font-bold py-2 px-4 rounded-full shadow-xl hover:shadow-lg transition-shadow"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
