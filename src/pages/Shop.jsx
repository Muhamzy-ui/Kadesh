import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import JerseyCard from '../components/JerseyCard';
import { jerseys, sports } from '../data/jerseys';
import { Search, SlidersHorizontal } from 'lucide-react';
import '../styles/shop.css';

const sortOptions = ['Featured', 'Price: Low–High', 'Price: High–Low', 'Top Rated', 'New Arrivals'];

export default function Shop() {
  const [activeSport, setActiveSport] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('Featured');
  const [inStockOnly, setInStockOnly] = useState(false);

  const filtered = useMemo(() => {
    let list = [...jerseys];
    if (activeSport !== 'all') list = list.filter((j) => j.sport === activeSport);
    if (inStockOnly) list = list.filter((j) => j.inStock);
    if (searchTerm) list = list.filter((j) => j.name.toLowerCase().includes(searchTerm.toLowerCase()));
    if (sortBy === 'Price: Low–High') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'Price: High–Low') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'Top Rated') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeSport, searchTerm, sortBy, inStockOnly]);

  return (
    <main className="page-content shop-page">
      {/* Page Header */}
      <div className="shop-page__hero">
        <div className="shop-page__hero-bg" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-red shop-page__eyebrow">✦ The Collection</p>
            <h1 className="section-title">All <span className="text-red">Jerseys</span></h1>
            <p className="text-muted">{filtered.length} kits available</p>
          </motion.div>
        </div>
      </div>

      <div className="container">
        {/* Filter Bar */}
        <div className="shop-filters">
          {/* Search */}
          <div className="shop-filters__search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search jerseys..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Sport tabs */}
          <div className="shop-filters__sports">
            {sports.map((s) => (
              <button
                key={s}
                className={`shop-filters__sport-btn ${activeSport === s ? 'active' : ''}`}
                onClick={() => setActiveSport(s)}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>

          {/* Sort + Stock */}
          <div className="shop-filters__right">
            <label className="shop-filters__toggle">
              <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />
              <span className="shop-filters__toggle-track" />
              <span>In Stock</span>
            </label>
            <div className="shop-filters__sort">
              <SlidersHorizontal size={14} />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                {sortOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <motion.div
            className="grid-3 shop-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {filtered.map((j) => <JerseyCard key={j.id} jersey={j} />)}
          </motion.div>
        ) : (
          <motion.div
            className="shop-empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p>😔 No jerseys match your filters.</p>
            <button className="btn btn-secondary" onClick={() => { setActiveSport('all'); setSearchTerm(''); }}>
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </main>
  );
}
