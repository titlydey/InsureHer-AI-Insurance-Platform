import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import PlanDetails from './pages/PlanDetails';
import Plans from './pages/Plans';
import Recommend from './pages/Recommend';

export default function App() {
  return <div className="app"><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/plans" element={<Plans/>}/><Route path="/plans/:id" element={<PlanDetails/>}/><Route path="/recommend" element={<Recommend/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/></Routes><Footer/></div>;
}
