import { ArrowLeft, CheckCircle2, Clock3, Headphones, IndianRupee, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const money = (v) => new Intl.NumberFormat('en-IN').format(v || 0);

export default function PlanDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [form, setForm] = useState({ phone:'', preferredContact:'Email', notes:'' });
  const [message, setMessage] = useState('');

  useEffect(() => { api.get(`/plans/${id}`).then(({data})=>setPlan(data.plan)).catch(()=>navigate('/plans')); }, [id, navigate]);

  const requestQuote = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    try {
      await api.post('/quotes', { ...form, planId:id });
      setMessage('Quote request submitted. You can track it in your dashboard.');
      setForm({ phone:'', preferredContact:'Email', notes:'' });
    } catch (error) { setMessage(error.response?.data?.message || 'Could not submit quote request'); }
  };

  if (!plan) return <div className="page-loader">Loading plan…</div>;
  return (
    <main className="page-section">
      <div className="container details-container">
        <Link className="back-link" to="/plans"><ArrowLeft size={17}/> Back to plans</Link>
        <div className="detail-grid">
          <section className="detail-main">
            <span className="pill">{plan.category}</span><h1>{plan.name}</h1><p className="provider">by {plan.provider}</p><p className="lead">{plan.description}</p>
            <div className="detail-stats"><div><IndianRupee/><span><small>Starting premium</small><strong>₹{money(plan.monthlyPremium)} / month</strong></span></div><div><ShieldCheck/><span><small>Coverage amount</small><strong>₹{money(plan.coverageAmount)}</strong></span></div></div>
            <div className="detail-block"><h2>What's included</h2><div className="feature-list">{plan.features.map(f=><div key={f}><CheckCircle2 size={19}/><span>{f}</span></div>)}</div></div>
            <div className="detail-block"><h2>Important details</h2><div className="info-cards"><div><Clock3/><span><strong>Waiting period</strong><small>{plan.waitingPeriod}</small></span></div><div><Headphones/><span><strong>Claim support</strong><small>{plan.claimSupport}</small></span></div></div></div>
          </section>
          <aside className="quote-card">
            <h3>Interested in this plan?</h3><p>Request a sample quote and keep track of your inquiry from your account.</p>
            {!quoteOpen ? <button className="button full" onClick={()=>user?setQuoteOpen(true):navigate('/login')}>Request a quote</button> : <form onSubmit={requestQuote} className="form-stack"><label>Phone<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91 98765 43210"/></label><label>Preferred contact<select value={form.preferredContact} onChange={e=>setForm({...form,preferredContact:e.target.value})}><option>Email</option><option>Phone</option></select></label><label>Notes<textarea maxLength="500" rows="3" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Anything you'd like us to know?"/></label><button className="button full">Submit request</button></form>}
            {message && <div className="form-message success">{message}</div>}
            <small className="disclaimer">Demo only. Submitting this form does not purchase or bind insurance coverage.</small>
          </aside>
        </div>
      </div>
    </main>
  );
}
