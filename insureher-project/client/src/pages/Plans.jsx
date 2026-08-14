import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PlanCard from '../components/PlanCard';
import api from '../services/api';

const categories = ['All', 'Health', 'Life', 'Maternity', 'Critical Illness', 'Personal Accident'];

export default function Plans() {
  const [params, setParams] = useSearchParams();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const category = params.get('category') || 'All';

  useEffect(() => {
    setLoading(true);
    api.get('/plans', { params: { category, search } })
      .then(({ data }) => setPlans(data.plans))
      .finally(() => setLoading(false));
  }, [category, search]);

  return (
    <main className="page-section">
      <div className="container">
        <div className="page-heading"><span className="eyebrow">Insurance marketplace</span><h1>Explore protection on your terms</h1><p>Filter and compare sample plans by the coverage that matters most to you.</p></div>
        <div className="filter-panel">
          <div className="search-box"><Search size={19}/><input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search plans, providers or benefits" /></div>
          <div className="filter-chips">{categories.map(c => <button key={c} className={category===c?'active':''} onClick={()=>setParams(c==='All'?{}:{category:c})}>{c}</button>)}</div>
        </div>
        {loading ? <div className="page-loader">Loading plans…</div> : plans.length ? <div className="plans-grid">{plans.map(plan => <PlanCard key={plan._id} plan={plan}/>)}</div> : <div className="empty-state"><h3>No plans found</h3><p>Try changing your search or category.</p></div>}
      </div>
    </main>
  );
}
