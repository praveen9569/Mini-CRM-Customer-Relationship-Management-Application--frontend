import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/api';

export default function CustomerDetail(){
  const { id } = useParams();
  const [data,setData] = useState(null);
  const [leadTitle, setLeadTitle] = useState('');
  const [status, setStatus] = useState('New');

  const fetch = async () => {
    const res = await API.get(`/customers/${id}`);
    setData(res.data);
  };

  useEffect(()=>{ fetch(); }, []);

  const addLead = async () => {
    if (!leadTitle) return alert('Enter title');
    await API.post(`/leads/customers/${id}/leads`, { title: leadTitle, status });
    setLeadTitle('');
    fetch();
  };

  const deleteLead = async (leadId) => {
    if (!confirm('Delete lead?')) return;
    await API.delete(`/leads/${leadId}`);
    fetch();
  };

  if (!data) return <div className="container mx-auto p-4">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl mb-2">{data.customer.name}</h2>
      <p className="text-gray-600 mb-4">{data.customer.email} • {data.customer.phone}</p>

      <div className="bg-white p-4 rounded shadow mb-6">
        <h3 className="font-medium mb-2">Add Lead</h3>
        <div className="flex gap-2">
          <input value={leadTitle} onChange={e=>setLeadTitle(e.target.value)} className="p-2 border rounded flex-1" placeholder="Lead title" />
          <select value={status} onChange={e=>setStatus(e.target.value)} className="p-2 border rounded">
            <option>New</option><option>Contacted</option><option>Converted</option><option>Lost</option>
          </select>
          <button onClick={addLead} className="px-3 py-1 bg-green-600 text-white rounded">Add</button>
        </div>
      </div>

      <div>
        <h3 className="text-lg mb-2">Leads</h3>
        <ul className="space-y-2">
          {data.leads.map(l => (
            <li key={l._id} className="bg-white p-3 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-medium">{l.title}</div>
                <div className="text-sm text-gray-500">{l.status} • ${l.value}</div>
              </div>
              <div>
                <button onClick={()=>deleteLead(l._id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}