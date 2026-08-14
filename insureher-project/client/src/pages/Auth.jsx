import { HeartHandshake, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Auth({ mode }) {
  const register = mode === 'register';
  const [form,setForm] = useState({name:'',email:'',password:'',age:'',city:'',occupation:'',dependents:0});
  const [error,setError] = useState('');
  const [loading,setLoading] = useState(false);
  const { authenticate } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => { e.preventDefault(); setLoading(true); setError(''); try { const {data}=await api.post(register?'/auth/register':'/auth/login',form); authenticate(data); navigate('/dashboard'); } catch(err){setError(err.response?.data?.message || 'Something went wrong');} finally{setLoading(false);} };

  return (
    <main className="auth-page">
      <div className="auth-side"><Link to="/" className="brand light-brand"><span className="brand-icon"><HeartHandshake size={22}/></span>Insure<span>Her</span></Link><div><span className="eyebrow light"><ShieldCheck size={16}/> Private by design</span><h1>{register?'Create your insurance workspace.':'Welcome back to smarter protection.'}</h1><p>Save plans, revisit personalized matches and keep your quote requests organized.</p></div></div>
      <div className="auth-form-wrap"><form className="auth-form" onSubmit={submit}><div><h2>{register?'Create account':'Sign in'}</h2><p>{register?'Start building your personalized protection shortlist.':'Access your saved plans and quote requests.'}</p></div>{register&&<div className="form-row"><label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Age<input type="number" min="18" max="100" value={form.age} onChange={e=>setForm({...form,age:e.target.value})}/></label></div>}<label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" minLength="8" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder={register?'Minimum 8 characters':''}/></label>{register&&<><div className="form-row"><label>City<input value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/></label><label>Dependents<input type="number" min="0" value={form.dependents} onChange={e=>setForm({...form,dependents:e.target.value})}/></label></div><label>Occupation<input value={form.occupation} onChange={e=>setForm({...form,occupation:e.target.value})}/></label></>}{error&&<div className="form-message error">{error}</div>}<button className="button full big" disabled={loading}>{loading?'Please wait…':register?'Create account':'Sign in'}</button><p className="auth-switch">{register?'Already have an account?':'New to InsureHer?'} <Link to={register?'/login':'/register'}>{register?'Sign in':'Create an account'}</Link></p></form></div>
    </main>
  );
}
