import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { Link } from 'react-router-dom';
import '../styles/cart.css';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart } = useCartStore();
  const totalPrice = items.reduce((s, i) => s + i.price * i.quantity, 0);

  const fmt = (n) => `₦${n.toLocaleString()}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.aside
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            {/* Header */}
            <div className="cart-drawer__header">
              <div className="cart-drawer__title">
                <ShoppingBag size={20} />
                <span>My Cart</span>
                {items.length > 0 && <span className="cart-drawer__count">{items.reduce((s,i)=>s+i.quantity,0)}</span>}
              </div>
              <div className="cart-drawer__header-actions">
                {items.length > 0 && (
                  <button className="cart-drawer__clear" onClick={clearCart}>Clear all</button>
                )}
                <button className="cart-drawer__close" onClick={closeCart} aria-label="Close cart">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="cart-drawer__body">
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div
                    className="cart-drawer__empty"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <ShoppingBag size={48} strokeWidth={1} />
                    <p>Your cart is empty</p>
                    <button className="btn btn-primary" onClick={closeCart}>Browse Jerseys</button>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={`${item.id}-${item.selectedColor}-${item.selectedSize}`}
                      className="cart-item"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      layout
                    >
                      <div className="cart-item__color-dot" style={{ background: item.selectedColor }} />
                      <div className="cart-item__info">
                        <p className="cart-item__name">{item.name}</p>
                        <p className="cart-item__meta">
                          Size: <strong>{item.selectedSize}</strong>
                          {item.customName && <> · <strong>{item.customName}</strong></>}
                        </p>
                        <p className="cart-item__price">{fmt(item.price * item.quantity)}</p>
                      </div>
                      <div className="cart-item__controls">
                        <div className="cart-item__qty">
                          <button onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity - 1)}>
                            <Minus size={12} />
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity + 1)}>
                            <Plus size={12} />
                          </button>
                        </div>
                        <button
                          className="cart-item__remove"
                          onClick={() => removeItem(item.id, item.selectedColor, item.selectedSize)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="cart-drawer__footer">
                <div className="cart-drawer__summary">
                  <span>Subtotal</span>
                  <span className="price">{fmt(totalPrice)}</span>
                </div>
                <div className="cart-drawer__summary cart-drawer__summary--small">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <Link to="/cart" className="btn btn-primary cart-drawer__checkout" onClick={closeCart}>
                  Checkout <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
