import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Truck, RotateCcw } from 'lucide-react';
import heroImg from '../assets/jersey_hero.png';
import '../styles/hero.css';

const perks = [
  { icon: <Zap size={18} />, label: 'Premium Quality' },
  { icon: <Shield size={18} />, label: 'Authentic Brand' },
  { icon: <Truck size={18} />, label: 'Fast Delivery' },
  { icon: <RotateCcw size={18} />, label: 'Easy Returns' },
];

const words = ['PERFORMANCE', 'PASSION', 'VICTORY'];

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      {/* Animated grid lines */}
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__inner container">
        {/* Left content */}
        <div className="hero__content">
          <motion.div
            className="hero__eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="badge badge-gold">✦ New Collection 2026</span>
          </motion.div>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            WEAR THE
            <span className="hero__title-accent"> SPIRIT</span>
            <br />
            OF
            <span className="hero__title-outline"> KADESH</span>
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Premium performance jerseys engineered for champions.
            <br />
            Built for the pitch. Designed for the culture.
          </motion.p>

          <motion.div
            className="hero__cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            <button className="btn btn-primary" onClick={() => navigate('/shop')}>
              Shop Now <ArrowRight size={16} />
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/customize')}>
              Customize Yours
            </button>
          </motion.div>

          {/* Perks */}
          <motion.div
            className="hero__perks"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
          >
            {perks.map(({ icon, label }) => (
              <div key={label} className="hero__perk">
                {icon}
                <span>{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Hero image */}
        <motion.div
          className="hero__image-wrap"
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="hero__image-glow" />
          <motion.img
            src={heroImg}
            alt="Kadesh Premium Jersey"
            className="hero__image"
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          />
          {/* Floating stat cards */}
          <motion.div
            className="hero__stat hero__stat--top"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
          >
            <span className="hero__stat-num">500+</span>
            <span className="hero__stat-label">Kits Sold</span>
          </motion.div>
          <motion.div
            className="hero__stat hero__stat--bottom"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1 }}
          >
            <span className="hero__stat-num">⭐ 4.9</span>
            <span className="hero__stat-label">Rating</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero__scroll"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <div className="hero__scroll-dot" />
      </motion.div>
    </section>
  );
}
