import { ArrowRight, Bookmark, IndianRupee, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const formatMoney = (value) => new Intl.NumberFormat('en-IN').format(value);

export default function PlanCard({ plan, score, reasons, onSaved, saved = false }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const save = async () => {
    if (!user) return navigate('/login');
    try {
      if (saved) await api.delete(`/users/saved/${plan._id}`);
      else await api.post(`/users/saved/${plan._id}`);
      onSaved?.(plan._id, !saved);
    } catch (error) {
      alert(error.response?.data?.message || 'Could not update saved plan');
    }
  };

  return (
    <article className="plan-card">
      <div className="plan-topline">
        <span className="pill">{plan.category}</span>
        {score ? <span className="match-score">{score}% match</span> : null}
      </div>
      <h3>{plan.name}</h3>
      <p className="provider">by {plan.provider}</p>
      <p className="plan-description">{plan.description}</p>
      <div className="plan-stats">
        <div><IndianRupee size={18} /><span><strong>₹{formatMoney(plan.monthlyPremium)}</strong><small>/month</small></span></div>
        <div><ShieldCheck size={18} /><span><strong>₹{formatMoney(plan.coverageAmount)}</strong><small>coverage</small></span></div>
      </div>
      {reasons?.length ? (
        <div className="match-reasons">
          {reasons.slice(0, 2).map((reason) => <span key={reason}>✓ {reason}</span>)}
        </div>
      ) : null}
      <div className="card-actions">
        <button className={`icon-button ${saved ? 'saved' : ''}`} onClick={save} title="Save plan"><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} /></button>
        <Link className="text-link" to={`/plans/${plan._id}`}>View details <ArrowRight size={17} /></Link>
      </div>
    </article>
  );
}
