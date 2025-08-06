import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center bg-amber-50">
      <h1 className="text-4xl text-white font-bold mb-4 font-montserrat bg-red-950 opacity-80 rounded-full p-6 mt-12 shadow-xl">KaarYaar Portal</h1>
      <p className="text-2xl font-montserrat text-gray-700 mt-4 mb-4">
        Your one stop solution for all Career related Problems!
      </p>
      <div className="flex items-center justify-center space-x-4 mt-8">
        <Link to="/register">
          <button className="bg-red-950 opacity-80 text-white font-bold py-2 px-4 rounded-full shadow-xl drop-shadow-xl hover:shadow-lg drop-shadow-xl transition-shadow">
            Register
          </button>
        </Link>
        <Link to="/login">
          <button className="bg-red-950 opacity-80 text-white font-bold py-2 px-4 rounded-full shadow-xl drop-shadow-xl hover:shadow-lg drop-shadow-xl transition-shadow">
            Login
          </button>
        </Link>
        <Link to="/admin">
          <button className="bg-red-950 opacity-80 text-white font-bold py-2 px-4 rounded-full shadow-xl drop-shadow-xl hover:shadow-lg drop-shadow-xl transition-shadow">
            Admin View
          </button>
        </Link>
      </div>
    </div>
  );
}