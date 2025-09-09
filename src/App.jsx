import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import CustomerDetail from './pages/CustomerDetail';
import Nav from './components/Nav';
import { useAuth } from './context/AuthContext';

const Private = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
};

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/" element={<Private><Dashboard/></Private>} />
        <Route path="/customers" element={<Private><Customers/></Private>} />
        <Route path="/customers/:id" element={<Private><CustomerDetail/></Private>} />
      </Routes>
    </div>
  );
}