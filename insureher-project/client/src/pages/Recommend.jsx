import { BrainCircuit, ChevronRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import PlanCard from '../components/PlanCard';
import api from '../services/api';

const priorities = ['Hospital expenses','Pregnancy & newborn care','Family income protection','Serious illness protection','Accident protection'];

export default function Recommend() {
  const [form, setForm] = useState({ age:28, lifeStage:'Independent professional', dependents:0, monthlyBudget:2000, coveragePreference:'Balanced', priorities:['Hospital expenses'] });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const togglePriority = (p) => setForm({...form, priorities: form.priorities.includes(p) ? form.priorities.filter(x=>x!==p) : [...form.priorities,p]});
  const submit = async (e) => { e.preventDefault(); setLoading(true); try { const {data}=await api.post('/recommendations',form); setResults(data.recommendations); window.scrollTo({top:0,behavior:'smooth'}); } finally { setLoading(false); } };

  if (results) return (
    <main className="page-section"><div className="container"><div className="results-head"><div><span className="eyebrow"><Sparkles size={16}/> Personalized results</span><h1>Your smart matches</h1><p>Ranked using your profile, budget, priorities and eligibility. Scores are explainable, not black-box decisions.</p></div><button className="button secondary" onClick={()=>setResults(null)}>Edit answers</button></div><div className="plans-grid">{results.map(r=><PlanCard key={r.plan._id} plan={r.plan} score={r.score} reasons={r.reasons}/>)}</div></div></main>
  );

  return (
    <main className="page-section recommend-bg">
      <div className="container recommendation-layout">
        <div className="recommend-copy"><span className="eyebrow"><BrainCircuit size={16}/> Explainable smart matching</span><h1>Let's find protection that fits your life.</h1><p>Answer a few simple questions. InsureHer will score eligible sample plans and explain why each recommendation may fit.</p><div className="privacy-note"><strong>Your answers stay focused on matching.</strong><span>This demo does not collect medical diagnoses, financial account details or payment information.</span></div></div>
        <form className="recommend-form" onSubmit={submit}>
          <div className="form-title"><span>1</span><div><h2>About you</h2><p>Basic information helps us check eligibility and life-stage fit.</p></div></div>
          <div className="form-row"><label>Age<input type="number" min="18" max="100" value={form.age} onChange={e=>setForm({...form,age:e.target.value})}/></label><label>Dependents<input type="number" min="0" max="20" value={form.dependents} onChange={e=>setForm({...form,dependents:e.target.value})}/></label></div>
          <label>Life stage<select value={form.lifeStage} onChange={e=>setForm({...form,lifeStage:e.target.value})}>{['Student / early career','Independent professional','Planning a family','Raising a family','Pre-retirement'].map(x=><option key={x}>{x}</option>)}</select></label>
          <div className="form-divider"></div>
          <div className="form-title"><span>2</span><div><h2>Your priorities</h2><p>Select all that matter to you.</p></div></div>
          <div className="choice-grid">{priorities.map(p=><button type="button" key={p} className={form.priorities.includes(p)?'selected':''} onClick={()=>togglePriority(p)}>{form.priorities.includes(p)?'✓':'+'} {p}</button>)}</div>
          <div className="form-divider"></div>
          <div className="form-title"><span>3</span><div><h2>Budget & preference</h2><p>Help us balance affordability and coverage.</p></div></div>
          <label>Monthly budget (₹)<input type="number" min="0" step="100" value={form.monthlyBudget} onChange={e=>setForm({...form,monthlyBudget:e.target.value})}/></label>
          <label>Coverage preference<select value={form.coveragePreference} onChange={e=>setForm({...form,coveragePreference:e.target.value})}><option>Balanced</option><option>Higher coverage</option><option>Lower premium</option></select></label>
          <button className="button full big" disabled={loading}>{loading?'Finding matches…':<>See my matches <ChevronRight size={19}/></>}</button>
        </form>
      </div>
    </main>
  );
}
