import { ArrowRight, BrainCircuit, HeartPulse, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={16} /> Personalized protection, simplified</span>
            <h1>Insurance that understands <span>your life.</span></h1>
            <p>Discover coverage tailored to your priorities, budget and stage of life with InsureHer's transparent smart-matching experience.</p>
            <div className="hero-actions">
              <Link className="button" to="/recommend">Find my best match <ArrowRight size={18} /></Link>
              <Link className="button secondary" to="/plans">Explore all plans</Link>
            </div>
            <div className="trust-row">
              <span><ShieldCheck size={17}/> Secure account</span>
              <span><BrainCircuit size={17}/> Explainable matching</span>
              <span><HeartPulse size={17}/> Women-focused categories</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="dashboard-preview">
              <div className="preview-header"><span>Smart Match</span><span className="live-dot">● Personalized</span></div>
              <div className="match-circle"><div><strong>94%</strong><span>Top match</span></div></div>
              <h3>HerHealth Premium</h3>
              <p>Strong fit for your priorities and coverage preference.</p>
              <div className="preview-bars">
                <div><span>Life stage</span><b style={{width:'94%'}}></b></div>
                <div><span>Budget fit</span><b style={{width:'82%'}}></b></div>
                <div><span>Coverage</span><b style={{width:'90%'}}></b></div>
              </div>
            </div>
            <div className="float-card one"><Users size={22}/><span><strong>Life-stage aware</strong><small>Recommendations that change with you</small></span></div>
            <div className="float-card two"><ShieldCheck size={22}/><span><strong>Clear benefits</strong><small>Compare before you decide</small></span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading centered"><span className="eyebrow">How it works</span><h2>From questions to clarity in minutes</h2><p>No jargon-heavy maze. Tell us what matters, understand why a plan matches, and take the next step.</p></div>
          <div className="feature-grid">
            {[
              ['01', 'Tell us about you', 'Share your age, life stage, dependents, priorities and monthly budget.'],
              ['02', 'Get smart matches', 'Our explainable scoring engine ranks eligible plans using your profile.'],
              ['03', 'Compare with confidence', 'Review premiums, coverage, features, waiting periods and match reasons.'],
              ['04', 'Save or request a quote', 'Create an account to save plans and track quote requests in one dashboard.']
            ].map(([num,title,text]) => <div className="feature-card" key={num}><span className="feature-number">{num}</span><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container category-layout">
          <div className="section-heading"><span className="eyebrow">Built around real life</span><h2>Protection for different priorities</h2><p>Explore sample categories covering health, family planning, income protection, serious illness and accidents.</p><Link className="text-link large" to="/plans">Browse every plan <ArrowRight size={18}/></Link></div>
          <div className="category-grid">
            {['Health','Maternity','Life','Critical Illness','Personal Accident'].map((c, i) => <Link to={`/plans?category=${encodeURIComponent(c)}`} className="category-card" key={c}><span>{['♡','✦','⌂','✚','⚡'][i]}</span><strong>{c}</strong><small>Explore coverage</small></Link>)}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-card"><div><span className="eyebrow light">Your next step</span><h2>Find coverage that fits you, not the average person.</h2></div><Link className="button white" to="/recommend">Start my smart match <ArrowRight size={18}/></Link></div>
      </section>
    </>
  );
}
