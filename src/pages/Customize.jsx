import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, RotateCcw, Check } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { colorNames } from '../data/jerseys';
import confetti from 'canvas-confetti';
import '../styles/customize.css';

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const palette = [
  '#1a1a2e', '#16213e', '#0f3460', '#e94560',
  '#c0392b', '#FF6B6B', '#ff4d4d', '#ff0000',
  '#2ecc71', '#2d6a4f', '#00D4FF', '#0099cc',
  '#9b59b6', '#ffffff', '#888888', '#0a0a0a',
];

export default function Customize() {
  const [primaryColor, setPrimaryColor] = useState('#1a1a2e');
  const [secondaryColor, setSecondaryColor] = useState('#FF6B6B');
  const [accentColor, setAccentColor] = useState('#00D4FF');
  const [playerName, setPlayerName] = useState('');
  const [playerNumber, setPlayerNumber] = useState('10');
  const [selectedSize, setSelectedSize] = useState('M');
  const [added, setAdded] = useState(false);
  const [activeZone, setActiveZone] = useState('primary');
  const { addItem, openCart } = useCartStore();

  const colorMap = { primary: primaryColor, secondary: secondaryColor, accent: accentColor };
  const setColorMap = { primary: setPrimaryColor, secondary: setSecondaryColor, accent: setAccentColor };

  const handleColorClick = (c) => setColorMap[activeZone](c);

  const basePrice = 18500;
  const customPrice = basePrice + (playerName ? 1500 : 0) + (playerNumber !== '10' ? 500 : 0);

  const handleAdd = () => {
    const product = {
      id: `custom-${Date.now()}`,
      name: `Kadesh Custom Kit${playerName ? ` · ${playerName.toUpperCase()}` : ''}`,
      price: customPrice,
      selectedColor: primaryColor,
      selectedSize,
      customName: playerName,
      customNumber: playerNumber,
      badge: 'Custom',
      inStock: true,
    };
    addItem(product);
    setAdded(true);
    confetti({ particleCount: 100, spread: 90, origin: { y: 0.7 }, colors: [primaryColor, secondaryColor, accentColor] });
    setTimeout(() => setAdded(false), 2500);
    openCart();
  };

  return (
    <main className="page-content customize-page">
      <div className="container">
        <motion.div
          className="customize-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-red customize-eyebrow">🎨 Custom Studio</p>
          <h1 className="section-title">Build Your <span className="text-red">Signature Kit</span></h1>
          <p className="text-muted">Design a jersey that's truly yours. Real-time preview below.</p>
        </motion.div>

        <div className="customize-layout">
          {/* Preview */}
          <motion.div
            className="customize-preview"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="customize-preview__card glass">
              <div className="customize-preview__glow" style={{ background: `radial-gradient(circle, ${primaryColor}44 0%, transparent 70%)` }} />
              <svg viewBox="0 0 260 280" xmlns="http://www.w3.org/2000/svg" className="customize-svg">
                {/* Body */}
                <path d="M90 30 L35 70 L60 100 L50 240 L210 240 L200 100 L225 70 L170 30 L155 50 C148 70 112 70 105 50 Z"
                  fill={primaryColor} stroke={secondaryColor} strokeWidth="3" />
                {/* Sleeves */}
                <path d="M35 70 L10 140 L55 150 L60 100 Z" fill={secondaryColor} opacity="0.9" />
                <path d="M225 70 L250 140 L205 150 L200 100 Z" fill={secondaryColor} opacity="0.9" />
                {/* Collar */}
                <path d="M105 50 C112 70 148 70 155 50 L148 45 C140 62 120 62 112 45 Z" fill={accentColor} />
                {/* Chest stripe */}
                <rect x="50" y="110" width="160" height="18" fill={accentColor} opacity="0.4" />
                {/* Number */}
                <text x="130" y="195" textAnchor="middle" fill="rgba(255,255,255,0.95)"
                  fontSize="52" fontWeight="bold" fontFamily="Bebas Neue, sans-serif">
                  {playerNumber || '10'}
                </text>
                {/* Name */}
                {playerName && (
                  <text x="130" y="145" textAnchor="middle" fill="rgba(255,255,255,0.9)"
                    fontSize="13" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="3">
                    {playerName.toUpperCase().slice(0, 12)}
                  </text>
                )}
                {/* Brand */}
                <text x="130" y="75" textAnchor="middle" fill={secondaryColor}
                  fontSize="11" fontFamily="Bebas Neue, sans-serif" letterSpacing="4">
                  KADESH
                </text>
              </svg>
              <p className="customize-preview__hint">Live Preview — Updates in real time</p>
            </div>
          </motion.div>

          {/* Controls */}
          <motion.div
            className="customize-controls"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* Color Zones */}
            <div className="customize-section">
              <h3 className="customize-section__title">Color Zones</h3>
              <div className="customize-zones">
                {Object.entries({ primary: primaryColor, secondary: secondaryColor, accent: accentColor }).map(([zone, color]) => (
                  <button
                    key={zone}
                    className={`customize-zone-btn ${activeZone === zone ? 'active' : ''}`}
                    onClick={() => setActiveZone(zone)}
                  >
                    <span className="customize-zone-swatch" style={{ background: color }} />
                    <span>{zone.charAt(0).toUpperCase() + zone.slice(1)}</span>
                    <span className="customize-zone-name">{colorNames[color] || color}</span>
                  </button>
                ))}
              </div>
              <div className="customize-palette">
                {palette.map((c) => (
                  <button
                    key={c}
                    className={`customize-palette-swatch ${colorMap[activeZone] === c ? 'active' : ''}`}
                    style={{ background: c, border: c === '#ffffff' ? '1px solid #333' : 'none' }}
                    onClick={() => handleColorClick(c)}
                    aria-label={c}
                  />
                ))}
              </div>
            </div>

            {/* Name & Number */}
            <div className="customize-section">
              <h3 className="customize-section__title">Name & Number</h3>
              <div className="customize-inputs">
                <div className="customize-field">
                  <label>Player Name</label>
                  <input
                    type="text"
                    placeholder="e.g. IBRAHIM"
                    maxLength={12}
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    className="customize-input"
                  />
                </div>
                <div className="customize-field">
                  <label>Number</label>
                  <input
                    type="number"
                    min={1} max={99}
                    value={playerNumber}
                    onChange={(e) => setPlayerNumber(e.target.value.slice(0, 2))}
                    className="customize-input customize-input--number"
                  />
                </div>
              </div>
            </div>

            {/* Size */}
            <div className="customize-section">
              <h3 className="customize-section__title">Size</h3>
              <div className="customize-sizes">
                {sizes.map((s) => (
                  <button
                    key={s}
                    className={`jersey-card__size ${selectedSize === s ? 'active' : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary & Add */}
            <div className="customize-summary">
              <div className="customize-summary__row">
                <span>Base Kit</span><span>₦{basePrice.toLocaleString()}</span>
              </div>
              {playerName && (
                <div className="customize-summary__row customize-summary__row--extra">
                  <span>Name printing</span><span>+₦1,500</span>
                </div>
              )}
              <div className="customize-summary__total">
                <span>Total</span>
                <span className="price">₦{customPrice.toLocaleString()}</span>
              </div>
              <motion.button
                className={`btn ${added ? 'btn-blue' : 'btn-primary'} customize-add-btn`}
                onClick={handleAdd}
                whileTap={{ scale: 0.95 }}
              >
                {added ? <><Check size={18}/> Added to Cart!</> : <><ShoppingBag size={18}/> Add to Cart</>}
              </motion.button>
              <button className="btn btn-secondary customize-reset-btn" onClick={() => { setPrimaryColor('#1a1a2e'); setSecondaryColor('#FF6B6B'); setAccentColor('#00D4FF'); setPlayerName(''); setPlayerNumber('10'); }}>
                <RotateCcw size={14} /> Reset Design
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
