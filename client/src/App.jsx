import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Home from './components/Home';
import RegistrationForm from './components/RegistrationForm';
import AdminView from './components/AdminView';
import Login from './components/Login';
import Register from './components/Register';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/apply" element={<RegistrationForm />} />
        <Route path="/admin" element={<AdminView />} />
      </Routes>
    </BrowserRouter>
  );
}