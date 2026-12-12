import React, { useState, useEffect } from 'react';
import './App.css';

const phonesData = [
  {
    id: 1,
    name: 'iPhone 17 Pro Max',
    brand: 'Apple',
    price: 1399,
    storage: '512GB',
    chip: 'A19 Pro',
    display: '6.9" OLED 120Hz',
    badge: 'HIT',
    img: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S26 Ultra',
    brand: 'Samsung',
    price: 1299,
    storage: '512GB',
    chip: 'Snapdragon 8 Elite 2',
    display: '6.8" Dynamic AMOLED',
    badge: 'AI PRO',
    img: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Xiaomi 16 Ultra',
    brand: 'Xiaomi',
    price: 980,
    storage: '512GB',
    chip: 'Snapdragon 8 Elite 2',
    display: '6.73" LTPO AMOLED',
    badge: 'LEICA',
    img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'iPhone 17 Air',
    brand: 'Apple',
    price: 999,
    storage: '256GB',
    chip: 'A19 Bionic',
    display: '6.6" Ultra Thin',
    badge: 'YANGI',
    img: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Samsung Galaxy Z Fold 7',
    brand: 'Samsung',
    price: 1799,
    storage: '1TB',
    chip: 'Snapdragon 8 Elite',
    display: '7.6" Foldable',
    badge: 'VIP',
    img: 'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Google Pixel 10 Pro',
    brand: 'Google',
    price: 1050,
    storage: '256GB',
    chip: 'Tensor G5',
    display: '6.7" Super Actua',
    badge: 'TOP CAMERA',
    img: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80',
  },
];

export default function App() {
  const [brand, setBrand] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cyberphone_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [toast, setToast] = useState('');
  const [orderDone, setOrderDone] = useState(false);

  useEffect(() => {
    localStorage.setItem('cyberphone_cart', JSON.stringify(cart));
  }, [cart]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  const addToCart = (phone) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === phone.id);
      if (exists) {
        return prev.map((item) =>
          item.id === phone.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...phone, qty: 1 }];
    });
    showToast(`${phone.name} savatchaga qo'shildi!`);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleCheckout = () => {
    setOrderDone(true);
    setTimeout(() => {
      setCart([]);
      setOrderDone(false);
      setIsCartOpen(false);
      showToast('Buyurtmangiz qabul qilindi!');
    }, 1800);
  };

  const filteredPhones = phonesData.filter((p) => {
    const matchBrand = brand === 'All' || p.brand === brand;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchBrand && matchSearch;
  });

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="store-wrapper">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />

      {toast && <div className="toast-popup">⚡ {toast}</div>}

      <nav className="navbar">
        <div className="brand-logo">
          <span className="pulse-dot" />
          MOBI<span>PULSE</span>
        </div>

        <div className="nav-right">
          <input
            type="text"
            className="search-input"
            placeholder="Model qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="cart-trigger" onClick={() => setIsCartOpen(true)}>
            <span>Savatcha</span>
            <span className="cart-badge">{totalItems}</span>
          </button>
        </div>
      </nav>

      <section className="hero-banner">
        <div className="hero-text">
          <div className="hero-tag">RASMIY FLAGMAN DO'KON • 2026</div>
          <h1>Kelajak smartfonlari bugun qo'lingizda</h1>
          <p>
            1 yillik rasmiy kafolat, bepul tezkor yetkazib berish va muddatli to'lov imkoniyati.
          </p>
          <div className="brand-pills">
            {['All', 'Apple', 'Samsung', 'Xiaomi', 'Google'].map((item) => (
              <button
                key={item}
                className={`pill-btn ${brand === item ? 'active' : ''}`}
                onClick={() => setBrand(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="hero-showcase">
          <div className="floating-card">
            <img
              src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80"
              alt="Flagship"
            />
            <div className="float-info">
              <span>TOP SOTUV</span>
              <h4>iPhone 17 Pro Max</h4>
              <strong>$1,399</strong>
            </div>
          </div>
        </div>
      </section>

      <main className="products-grid">
        {filteredPhones.map((phone, idx) => (
          <div
            className="phone-card"
            key={phone.id}
            style={{ animationDelay: `${idx * 0.08}s` }}
          >
            <div className="card-media" onClick={() => setQuickView(phone)}>
              <span className="model-badge">{phone.badge}</span>
              <img src={phone.img} alt={phone.name} />
              <div className="hover-overlay">
                <span>Batafsil ko'rish</span>
              </div>
            </div>

            <div className="card-content">
              <div className="brand-row">
                <span className="brand-name">{phone.brand}</span>
                <span className="storage-tag">{phone.storage}</span>
              </div>
              <h3>{phone.name}</h3>
              <p className="specs-line">
                {phone.chip} • {phone.display}
              </p>

              <div className="card-bottom">
                <div className="price-tag">${phone.price}</div>
                <button className="buy-btn" onClick={() => addToCart(phone)}>
                  + Savatga
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>

      {quickView && (
        <div className="modal-backdrop" onClick={() => setQuickView(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-x" onClick={() => setQuickView(null)}>✕</button>
            <img src={quickView.img} alt={quickView.name} />
            <div className="modal-details">
              <span className="brand-name">{quickView.brand}</span>
              <h2>{quickView.name}</h2>
              <ul className="spec-list">
                <li><strong>Protsessor:</strong> {quickView.chip}</li>
                <li><strong>Ekran:</strong> {quickView.display}</li>
                <li><strong>Xotira:</strong> {quickView.storage}</li>
              </ul>
              <div className="modal-footer">
                <span className="modal-price">${quickView.price}</span>
                <button
                  className="buy-btn"
                  onClick={() => {
                    addToCart(quickView);
                    setQuickView(null);
                  }}
                >
                  Savatga qo'shish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        className={`drawer-backdrop ${isCartOpen ? 'open' : ''}`}
        onClick={() => setIsCartOpen(false)}
      >
        <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-top">
            <h2>Savatcha ({totalItems})</h2>
            <button onClick={() => setIsCartOpen(false)}>✕</button>
          </div>

          {orderDone ? (
            <div className="success-anim">
              <div className="check-circle">✓</div>
              <h3>To'lov tasdiqlandi!</h3>
              <p>Kuryer tez orada bog'lanadi</p>
            </div>
          ) : cart.length === 0 ? (
            <div className="empty-cart">Savatchangiz hozircha bo'sh</div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-row" key={item.id}>
                    <img src={item.img} alt={item.name} />
                    <div className="cart-info">
                      <h4>{item.name}</h4>
                      <span>${item.price * item.qty}</span>
                    </div>
                    <div className="qty-controls">
                      <button onClick={() => updateQty(item.id, -1)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="drawer-footer">
                <div className="total-line">
                  <span>Jami summa:</span>
                  <strong>${totalPrice}</strong>
                </div>
                <button className="checkout-btn" onClick={handleCheckout}>
                  Rasmiylashtirish
                </button>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}