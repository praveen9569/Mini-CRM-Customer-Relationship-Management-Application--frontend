import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/api';

export default function Register(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [err,setErr]=useState(''); const nav=useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      await API.post('/auth/register', { name, email, password });
      nav('/login');
    } catch (err) {
      setErr(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-md">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl mb-4">Register</h2>
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full p-2 border rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="w-full p-2 border rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="w-full py-2 bg-green-600 text-white rounded">Register</button>
        </form>
        {err && <p className="text-red-500 mt-2">{err}</p>}
      </div>
    </div>
  );
}