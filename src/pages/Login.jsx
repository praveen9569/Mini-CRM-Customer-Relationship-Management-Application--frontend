import React, {useState} from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [err,setErr]=useState('');
  const nav = useNavigate();
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await API.post('/auth/login', { email, password });
      login(res.data);
      nav('/');
    } catch (err) {
      setErr(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-md">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl mb-4">Login</h2>
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="w-full p-2 border rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="w-full py-2 bg-blue-600 text-white rounded">Login</button>
        </form>
        {err && <p className="text-red-500 mt-2">{err}</p>}
        <p className="mt-3">Don't have account? <Link to="/register" className="text-blue-600">Register</Link></p>
      </div>
    </div>
  )
}