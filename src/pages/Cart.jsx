import { motion } from 'framer-motion';
import { useCartStore } from '../store/useCartStore';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/cartpage.css';

export default function Cart() {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();
  const totalPrice = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const fmt = (n) => `₦${n.toLocaleString()}`;

  if (items.length === 0) {
    return (
      <main className="page-content cart-page">
        <div className="container cart-empty">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <ShoppingBag size={72} strokeWidth={1} />
            <h2>Your cart is empty</h2>
            <p>Add some legendary kits to your cart and come back here.</p>
            <Link to="/shop" className="btn btn-primary">Browse Jerseys <ArrowRight size={16} /></Link>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-content cart-page">
      <div className="container">
        <motion.div
          className="cart-page__header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="section-title">Your <span className="text-gold">Cart</span></h1>
          <p className="text-muted">{totalItems} item{totalItems !== 1 ? 's' : ''}</p>
        </motion.div>

        <div className="cart-page__layout">
          {/* Items list */}
          <div className="cart-page__items">
            {items.map((item, i) => (
              <motion.div
                key={`${item.id}-${item.selectedColor}-${item.selectedSize}`}
                className="cart-page__item glass"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                layout
              >
                {/* Color preview */}
                <div className="cart-page__item-visual">
                  <svg viewBox="0 0 80 90" xmlns="http://www.w3.org/2000/svg" width="80" height="90">
                    <path d="M30 10 L8 26 L18 38 L16 82 L64 82 L62 38 L72 26 L50 10 L44 18 C41 26 39 26 36 18 Z"
                      fill={item.selectedColor} stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"/>
                    <text x="40" y="62" textAnchor="middle" fill="rgba(255,255,255,0.9)"
                      fontSize="20" fontWeight="bold" fontFamily="Bebas Neue, sans-serif">
                      {item.customNumber || ''}
                    </text>
                  </svg>
                </div>

                <div className="cart-page__item-info">
                  <h3>{item.name}</h3>
                  <p className="text-muted">
                    Size: <strong>{item.selectedSize}</strong>
                    {item.customName && <> · Name: <strong>{item.customName}</strong></>}
                  </p>
                  <p className="price">{fmt(item.price)}</p>
                </div>

                <div className="cart-page__item-controls">
                  <div className="cart-page__qty">
                    <button onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity - 1)}>
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity + 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="cart-page__subtotal">{fmt(item.price * item.quantity)}</p>
                  <button
                    className="cart-page__remove"
                    onClick={() => removeItem(item.id, item.selectedColor, item.selectedSize)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}

            <div className="cart-page__actions">
              <Link to="/shop" className="btn btn-secondary">
                <ArrowLeft size={16} /> Continue Shopping
              </Link>
              <button className="btn btn-ghost" onClick={clearCart}>Clear Cart</button>
            </div>
          </div>

          {/* Order summary */}
          <motion.div
            className="cart-page__summary glass"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="cart-page__summary-title">Order Summary</h3>
            <div className="cart-page__summary-rows">
              <div className="cart-page__summary-row">
                <span>Subtotal ({totalItems} items)</span>
                <span>{fmt(totalPrice)}</span>
              </div>
              <div className="cart-page__summary-row">
                <span>Shipping</span>
                <span className="text-gold">Free</span>
              </div>
              <div className="cart-page__summary-row">
                <span>VAT (7.5%)</span>
                <span>{fmt(Math.round(totalPrice * 0.075))}</span>
              </div>
            </div>
            <div className="cart-page__summary-total">
              <span>Total</span>
              <span className="price">{fmt(totalPrice + Math.round(totalPrice * 0.075))}</span>
            </div>

            <button className="btn btn-primary cart-page__checkout-btn">
              Proceed to Checkout <ArrowRight size={16} />
            </button>

            <div className="cart-page__trust">
              <p>🔒 Secure SSL Checkout</p>
              <p>🚚 Free delivery on all orders</p>
              <p>↩ 30-day hassle-free returns</p>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
