import { HeartHandshake } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand"><span className="brand-icon"><HeartHandshake size={20} /></span>Insure<span>Her</span></div>
          <p>Smarter insurance discovery for every stage of life.</p>
        </div>
        <div>
          <strong>Demo platform</strong>
          <p>Educational use only. Coverage details shown are sample data and not financial advice.</p>
        </div>
      </div>
      <div className="container copyright">© 2026 InsureHer. Made with ❤️ by Titly Dey. Built with React, Express and MongoDB.</div>
    </footer>
  );
}
