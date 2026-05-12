import { motion } from 'framer-motion';
import { ShoppingBag, Star, Check } from 'lucide-react';
import { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import confetti from 'canvas-confetti';
import '../styles/jerseycard.css';

export default function JerseyCard({ jersey }) {
  const [flipped, setFlipped] = useState(false);
  const [selectedColor, setSelectedColor] = useState(jersey.colors?.[0] || '#ccc');
  const [selectedSize, setSelectedSize] = useState(jersey.sizes?.[1] || jersey.sizes?.[0] || 'M');
  const [added, setAdded] = useState(false);
  const { addItem, openCart } = useCartStore();

  const handleAdd = (e) => {
    e.stopPropagation();
    if (!jersey.inStock) return;
    addItem({ ...jersey, selectedColor, selectedSize });
    setAdded(true);
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.8 }, colors: ['#FF6B6B', '#00D4FF', '#ffffff'] });
    setTimeout(() => setAdded(false), 2000);
  };

  const fmt = (n) => `₦${n.toLocaleString()}`;

  return (
    <motion.div
      className="jersey-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
    >
      {/* Badge */}
      {jersey.badge && (
        <span className={`badge badge-red jersey-card__badge`}>{jersey.badge}</span>
      )}

      {/* 3D Flip Image Area */}
      <div
        className={`jersey-card__flip ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped((p) => !p)}
        title="Click to flip"
      >
        <div className="jersey-card__flip-inner">
          <div className="jersey-card__face jersey-card__face--front">
            <div className="jersey-card__image-container">
              <img src={jersey.image} alt={jersey.name} className="jersey-card__real-image" />
              <div className="jersey-card__image-overlay" />
            </div>
          </div>
          <div className="jersey-card__face jersey-card__face--back">
            <div className="jersey-card__back-info">
              <h4>Features</h4>
              {jersey.features?.map((f) => (
                <div key={f} className="jersey-card__feature">
                  <Check size={12} /> <span>{f}</span>
                </div>
              ))}
              <p className="jersey-card__desc">{jersey.description}</p>
            </div>
          </div>
        </div>
        <span className="jersey-card__flip-hint">Click to flip</span>
      </div>

      {/* Info */}
      <div className="jersey-card__info">
        <div className="jersey-card__rating">
          <div className="stars">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} size={12} fill={i < Math.round(jersey.rating) ? 'currentColor' : 'none'} />
            ))}
          </div>
          <span>({jersey.reviews})</span>
        </div>
        <h3 className="jersey-card__name">{jersey.name}</h3>
        <p className="jersey-card__sport">{jersey.sport}</p>

        {/* Color Picker */}
        <div className="jersey-card__colors">
          {jersey.colors.map((c) => (
            <button
              key={c}
              className={`jersey-card__color-swatch ${selectedColor === c ? 'active' : ''}`}
              style={{ background: c }}
              onClick={() => setSelectedColor(c)}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>

        {/* Size Picker */}
        <div className="jersey-card__sizes">
          {jersey.sizes.map((s) => (
            <button
              key={s}
              className={`jersey-card__size ${selectedSize === s ? 'active' : ''}`}
              onClick={() => setSelectedSize(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="jersey-card__footer">
          <span className="price">{fmt(jersey.price)}</span>
          <motion.button
            className={`btn ${added ? 'btn-blue' : 'btn-primary'} jersey-card__add-btn`}
            onClick={handleAdd}
            whileTap={{ scale: 0.93 }}
            disabled={!jersey.inStock}
          >
            {!jersey.inStock ? 'Out of Stock' : added ? <><Check size={14} /> Added!</> : <><ShoppingBag size={14} /> Add</>}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
