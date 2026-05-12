import { motion } from 'framer-motion';
import { Trophy, Users, Target, Heart } from 'lucide-react';
import '../styles/about.css';

const timeline = [
  { year: '2018', title: 'The Idea', desc: 'Founded in Lagos, Kadesh started as a dream — to give Nigerian athletes premium kits that match world-class standards.' },
  { year: '2020', title: 'First Collection', desc: 'Launched the "Roots" collection with 50 handcrafted jerseys. Sold out in 48 hours.' },
  { year: '2022', title: 'Going National', desc: 'Expanded to serve over 50 youth football academies across Nigeria. 2,000+ kits delivered.' },
  { year: '2024', title: 'Custom Studio', desc: 'Launched the online customization studio — design your kit in minutes from anywhere.' },
  { year: '2026', title: 'Today', desc: 'Serving 200+ teams, athletes & clubs. Still built on the same foundation: quality, passion, culture.' },
];

const values = [
  { icon: <Trophy size={28} />, title: 'Excellence', desc: 'Every stitch, every color, every detail is held to the highest standard.' },
  { icon: <Heart size={28} />, title: 'Passion', desc: 'We live and breathe sport. Our kits are made by fans, for fans.' },
  { icon: <Users size={28} />, title: 'Community', desc: 'From grassroots to elite — we serve every level of the beautiful game.' },
  { icon: <Target size={28} />, title: 'Purpose', desc: 'We believe a great kit gives athletes the confidence to perform at their peak.' },
];

const team = [
  { name: 'Kadesh Ibrahim', role: 'Founder & CEO', color: '#FF6B6B' },
  { name: 'Amina Bello', role: 'Head of Design', color: '#00D4FF' },
  { name: 'Chukwuemeka Obi', role: 'Operations Lead', color: '#9b59b6' },
  { name: 'Fatima Abubakar', role: 'Brand Director', color: '#e94560' },
];

export default function About() {
  return (
    <main className="page-content about-page">
      {/* Hero */}
      <div className="about-hero">
        <div className="about-hero__bg" />
        <div className="container about-hero__content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-red about-eyebrow">✦ Our Story</p>
            <h1 className="section-title">Wear the <span className="text-red">Spirit</span><br />of <span style={{ WebkitTextStroke: '2px #00D4FF', color: 'transparent' }}>Kadesh</span></h1>
            <p className="about-hero__sub">
              Born in Lagos. Built for champions. Kadesh is more than a jersey brand — it's a movement
              that believes every athlete deserves to look and feel elite.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Values */}
      <section className="section">
        <div className="container">
          <motion.div
            className="about-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">What We <span className="text-red">Stand For</span></h2>
          </motion.div>
          <div className="grid-2 about-values">
            {values.map(({ icon, title, desc }, i) => (
              <motion.div
                key={title}
                className="about-value-card glass"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="about-value-icon">{icon}</div>
                <div>
                  <h3 className="about-value-title">{title}</h3>
                  <p className="about-value-desc">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section about-timeline-section">
        <div className="container">
          <motion.div
            className="about-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Our <span className="text-red">Journey</span></h2>
          </motion.div>
          <div className="about-timeline">
            {timeline.map(({ year, title, desc }, i) => (
              <motion.div
                key={year}
                className="about-timeline__item"
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="about-timeline__dot" />
                <div className="about-timeline__content glass">
                  <span className="about-timeline__year">{year}</span>
                  <h3 className="about-timeline__title">{title}</h3>
                  <p className="about-timeline__desc">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <motion.div
            className="about-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Meet the <span className="text-red">Team</span></h2>
          </motion.div>
          <div className="grid-2 about-team">
            {team.map(({ name, role, color }, i) => (
              <motion.div
                key={name}
                className="about-team-card glass"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="about-team-avatar" style={{ background: `${color}22`, borderColor: color }}>
                  <span style={{ color }}>{name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <h3 className="about-team-name">{name}</h3>
                  <p className="about-team-role" style={{ color }}>{role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
