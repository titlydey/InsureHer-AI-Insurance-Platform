import { Bookmark, FileText, Sparkles, UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PlanCard from '../components/PlanCard';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Dashboard() {
  const { user } = useAuth();
  const [saved,setSaved] = useState([]);
  const [quotes,setQuotes] = useState([]);
  const load = async () => { const [s,q] = await Promise.all([api.get('/users/saved'),api.get('/quotes')]); setSaved(s.data.plans); setQuotes(q.data.quotes); };
  useEffect(()=>{load();},[]);
  const handleSaved = (id,isSaved)=>{if(!isSaved)setSaved(saved.filter(p=>p._id!==id));};

  return (
    <main className="page-section dashboard-page"><div className="container"><div className="dashboard-head"><div><span className="eyebrow">Your insurance workspace</span><h1>Hi, {user?.name?.split(' ')[0]}.</h1><p>Pick up where you left off and keep your insurance search organized.</p></div><Link className="button" to="/recommend"><Sparkles size={17}/> New smart match</Link></div>
    <div className="metric-grid"><div><span><Bookmark/></span><strong>{saved.length}</strong><small>Saved plans</small></div><div><span><FileText/></span><strong>{quotes.length}</strong><small>Quote requests</small></div><div><span><UserRound/></span><strong>{user?.dependents || 0}</strong><small>Dependents</small></div></div>
    <section className="dashboard-section"><div className="section-line"><div><h2>Saved plans</h2><p>Your shortlist for easy comparison.</p></div><Link className="text-link" to="/plans">Explore more</Link></div>{saved.length?<div className="plans-grid">{saved.map(p=><PlanCard key={p._id} plan={p} saved onSaved={handleSaved}/>)}</div>:<div className="empty-state"><Bookmark size={30}/><h3>No saved plans yet</h3><p>Browse plans and use the bookmark icon to build your shortlist.</p><Link className="button secondary" to="/plans">Browse plans</Link></div>}</section>
    <section className="dashboard-section"><div className="section-line"><div><h2>Quote requests</h2><p>Track the demo inquiries you've submitted.</p></div></div>{quotes.length?<div className="quote-table">{quotes.map(q=><div className="quote-row" key={q._id}><div><strong>{q.plan?.name}</strong><small>{q.plan?.provider} • {new Date(q.createdAt).toLocaleDateString('en-IN')}</small></div><span className={`status ${q.status.toLowerCase()}`}>{q.status}</span><div><small>Preferred contact</small><strong>{q.preferredContact}</strong></div></div>)}</div>:<div className="empty-state compact"><FileText size={28}/><h3>No quote requests yet</h3><p>Open any plan to submit a demo quote request.</p></div>}</section>
    </div></main>
  );
}
