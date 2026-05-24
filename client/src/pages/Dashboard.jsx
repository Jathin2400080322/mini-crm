import { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

const STATUS_COLORS = { new: '#3498db', contacted: '#f39c12', converted: '#27ae60' };

export default function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const fetchLeads = async () => {
    try {
      const { data } = await axios.get('/leads');
      setLeads(data);
    } catch {
      navigate('/login');
    }
  };

  useEffect(() => { fetchLeads(); }, []);

  const updateLead = async (id, updates) => {
    await axios.put(`/leads/${id}`, updates);
    fetchLeads();
  };

  const deleteLead = async (id) => {
    if (window.confirm('Delete this lead?')) {
      await axios.delete(`/leads/${id}`);
      fetchLeads();
    }
  };

  const logout = () => { localStorage.removeItem('token'); navigate('/login'); };

  const filtered = leads.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.email.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === 'new').length,
    contacted: leads.filter(l => l.status === 'contacted').length,
    converted: leads.filter(l => l.status === 'converted').length,
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h2>📋 Lead Dashboard</h2>
        <button onClick={logout} style={{ padding:'8px 16px' }}>Logout</button>
      </div>

      <div style={{ display:'flex', gap:16, marginBottom:20 }}>
        {Object.entries(stats).map(([key, val]) => (
          <div key={key} style={{ background:'#f0f0f0', padding:'12px 20px', borderRadius:8, textAlign:'center' }}>
            <div style={{ fontSize:24, fontWeight:'bold' }}>{val}</div>
            <div style={{ textTransform:'capitalize' }}>{key}</div>
          </div>
        ))}
      </div>

      <input placeholder="🔍 Search by name or email..." value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding:8, width:'100%', marginBottom:16, boxSizing:'border-box' }} />

      <table style={{ width:'100%', borderCollapse:'collapse' }}>
        <thead>
          <tr style={{ background:'#333', color:'#fff' }}>
            {['Name','Email','Phone','Source','Status','Notes','Date','Actions'].map(h => (
              <th key={h} style={{ padding:'10px 8px', textAlign:'left' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map(lead => (
            <tr key={lead._id} style={{ borderBottom:'1px solid #ddd' }}>
              <td style={{ padding:'8px' }}>{lead.name}</td>
              <td style={{ padding:'8px' }}>{lead.email}</td>
              <td style={{ padding:'8px' }}>{lead.phone || '—'}</td>
              <td style={{ padding:'8px' }}>{lead.source}</td>
              <td style={{ padding:'8px' }}>
                <select value={lead.status}
                  onChange={e => updateLead(lead._id, { status: e.target.value })}
                  style={{ background: STATUS_COLORS[lead.status], color:'#fff', border:'none', padding:'4px 8px', borderRadius:4 }}>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="converted">Converted</option>
                </select>
              </td>
              <td style={{ padding:'8px' }}>
                <input defaultValue={lead.notes}
                  onBlur={e => updateLead(lead._id, { notes: e.target.value })}
                  placeholder="Add note..."
                  style={{ width:150, padding:4 }} />
              </td>
              <td style={{ padding:'8px', fontSize:12, color:'#888' }}>
                {new Date(lead.createdAt).toLocaleDateString()}
              </td>
              <td style={{ padding:'8px' }}>
                <button onClick={() => deleteLead(lead._id)}
                  style={{ background:'#e74c3c', color:'#fff', border:'none', padding:'4px 10px', borderRadius:4, cursor:'pointer' }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}