import { useState } from 'react';
import axios from '../api/axios';

export default function PublicForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', source: 'Website' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('/leads', form);
    setSubmitted(true);
  };

  if (submitted) return (
    <h2 style={{ textAlign:'center', marginTop:100 }}>
      ✅ Thanks! We'll contact you soon.
    </h2>
  );

  return (
    <div style={{ maxWidth: 500, margin: '80px auto', padding: 20 }}>
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        {['name','email','phone'].map(field => (
          <input key={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={e => setForm({...form, [field]: e.target.value})}
            style={{ display:'block', width:'100%', marginBottom:10, padding:8 }}
            required={field !== 'phone'} />
        ))}
        <button type="submit" style={{ padding:'10px 20px' }}>Submit</button>
      </form>
    </div>
  );
}