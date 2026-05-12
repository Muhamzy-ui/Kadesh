import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import JerseyCard from '../components/JerseyCard';
import { jerseys } from '../data/jerseys';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Trophy, Users, Star } from 'lucide-react';
import '../styles/home.css';

const stats = [
  { icon: <Trophy size={28} />, value: '500+', label: 'Kits Delivered' },
  { icon: <Users size={28} />, value: '200+', label: 'Happy Teams' },
  { icon: <Star size={28} />, value: '4.9★', label: 'Average Rating' },
];

export default function Home() {
  const navigate = useNavigate();
  const featured = jerseys.filter((j) => j.badge).slice(0, 3);

  return (
    <main className="page-content">
      <HeroSection />

      {/* Stats bar */}
      <section className="stats-bar">
        <div className="container stats-bar__inner">
          {stats.map(({ icon, value, label }, i) => (
            <motion.div
              key={label}
              className="stats-bar__item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="stats-bar__icon">{icon}</span>
              <div>
                <p className="stats-bar__value">{value}</p>
                <p className="stats-bar__label">{label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured jerseys */}
      <section className="section">
        <div className="container">
          <motion.div
            className="home-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="text-red home-section-eyebrow">✦ Hand Picked</p>
              <h2 className="section-title">Featured <span className="text-red">Drops</span></h2>
              <p className="section-subtitle">The kits everyone's talking about right now.</p>
            </div>
            <button className="btn btn-secondary" onClick={() => navigate('/shop')}>
              View All <ArrowRight size={16} />
            </button>
          </motion.div>

          <div className="grid-3">
            {featured.map((j) => <JerseyCard key={j.id} jersey={j} />)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="home-section-header">
            <div>
              <p className="text-red home-section-eyebrow">✦ Community</p>
              <h2 className="section-title">The Kadesh <span className="text-red">Legacy</span></h2>
            </div>
          </div>
          <div className="grid-3">
            {[
              { name: 'Marcus K.', role: 'Pro Athlete', text: 'The breathability of the fabric is unmatched. Kadesh is the new standard.' },
              { name: 'Sarah J.', role: 'Sports Stylist', text: 'The customizer is a game-changer. I can visualize every stitch before ordering.' },
              { name: 'David O.', role: 'Team Captain', text: 'Our team kit looks incredible. The light red accent really pops on the pitch.' },
            ].map((t, i) => (
              <motion.div 
                key={i} 
                className="glass testimonial-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="stars">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar" style={{ background: `var(--clr-primary-dim)` }}>{t.name[0]}</div>
                  <div>
                    <h4 className="testimonial-name">{t.name}</h4>
                    <p className="testimonial-role">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="home-cta">
        <div className="container">
          <motion.div
            className="home-cta__card glass"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="home-cta__glow" />
            <p className="home-cta__eyebrow badge badge-blue">🎨 Custom Studio</p>
            <h2 className="home-cta__title">Design Your Own<br /><span className="text-red">Signature Kit</span></h2>
            <p className="home-cta__sub">Pick colors, add your name & number, and get a jersey as unique as your game.</p>
            <button className="btn btn-primary" onClick={() => navigate('/customize')}>
              Start Customizing <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
