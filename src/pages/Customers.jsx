import React, {useEffect, useState} from 'react';
import API from '../api/api';
import { Link } from 'react-router-dom';

export default function Customers(){
  const [customers,setCustomers] = useState([]);
  const [q,setQ] = useState('');
  const [page,setPage] = useState(1);

  const fetchCustomers = async () => {
    const res = await API.get('/customers', { params: { q, page, limit: 10 }});
    setCustomers(res.data.data);
  };

  useEffect(()=>{ fetchCustomers(); }, [q,page]);

  const deleteCustomer = async (id) => {
    if (!confirm('Delete customer?')) return;
    await API.delete(`/customers/${id}`);
    fetchCustomers();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl">Customers</h2>
        <Link to="/customers/new" className="px-3 py-1 bg-blue-600 text-white rounded">Add</Link>
      </div>
      <div className="mb-4">
        <input value={q} onChange={e=>setQ(e.target.value)} className="p-2 border rounded w-full max-w-sm" placeholder="Search" />
      </div>
      <ul className="space-y-2">
        {customers.map(c=>(
          <li key={c._id} className="bg-white p-3 rounded shadow flex justify-between items-center">
            <div>
              <Link to={`/customers/${c._id}`} className="font-medium">{c.name}</Link>
              <div className="text-sm text-gray-500">{c.email} • {c.phone}</div>
            </div>
            <div>
              <button onClick={()=>deleteCustomer(c._id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}