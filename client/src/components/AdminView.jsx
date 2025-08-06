import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api"; 

export default function AdminView() {
    const [apps, setApps] = useState([]);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        delete api.defaults.headers.common["Authorization"];
        navigate("/login");
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            return navigate ('/login', { replace: true });
        }

        let payload= null;
        try {
            payload = JSON.parse(atob(token.split('.')[1]));
        } catch (e) {
            return navigate('/login', { replace: true });
        }

        if (payload.role !== 'admin') {
            return navigate('/login', { replace: true });
        }

        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        api.get('/api/applicants').then( (res) => setApps(res.data)).catch((err) => {
            if (err.response?.status === 401 || err.response?.status === 403) {
                navigate('/login');
            } else {
                console.error("Error fetching applicants:", err);
            }
        });
    }, [navigate]);
    
    return (
        <div className="min-h-screen flex flex-col items-center bg-amber-50">
            <h2 className="text-4xl text-white font-bold mb-4 font-montserrat bg-red-950 opacity-80 rounded-full p-6 mt-12 shadow-xl">Applicants</h2>
            <ul className="w-full max-w-2xl bg-white/30 p-6 rounded-md shadow-xl space-y-4">
                {apps.map(a => (
                    <li key={a._id}>
                        <strong>{a.name}</strong> ({a.role}) - {new Date(a.appliedAt).toLocaleDateString()} <br />
                       <a className="text-blue-600 hover:underline text-sm">{a.email}</a> {a.resumeURL && <a href={a.resumeURL} target="blank" className="text-blue-600 hover:underline text-sm">[View Resume]</a>}
                    </li>
                ))}
            </ul>
            <button
                onClick={handleLogout}
                className="bg-red-950 opacity-80 text-white font-bold py-2 px-4 mt-6 rounded-full shadow-xl drop-shadow-xl hover:shadow-lg drop-shadow-xl transition-shadow">Logout</button>
        </div>
    );
}