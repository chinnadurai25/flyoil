import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import bottleImage from '../../assets/images/flyoilbottel.png';
import Reveal from '../Reveal/Reveal';
import './Products.css';

const PRICE_PER_BOTTLE = 150;
const features = ['100% Natural', 'Cold Pressed', 'No Chemicals', 'Healthy & Pure'];

export default function Products() {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [toast, setToast] = useState('');

  const totalPrice = useMemo(() => quantity * PRICE_PER_BOTTLE, [quantity]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const updateQuantity = (nextQuantity) => {
    setQuantity(Math.max(1, nextQuantity));
  };

  const handleAddToCart = () => {
    const cartEntry = {
      product: 'FlyOil Premium Coconut Oil',
      quantity,
      totalPrice,
      addedAt: Date.now(),
    };

    try {
      const existingCart = JSON.parse(window.localStorage.getItem('flyoil-cart') || '[]');
      window.localStorage.setItem('flyoil-cart', JSON.stringify([...existingCart, cartEntry]));
      window.dispatchEvent(new Event('flyoil-cart-updated'));
    } catch {
      // Local storage is optional; the UI still shows the success message.
    }

    setToast(`${quantity} bottle${quantity > 1 ? 's' : ''} added to cart`);
  };

  const handleOrderNow = () => {
    navigate('/order', { state: { quantity, totalPrice } });
  };

  return (
    <section id="products" className="section products">
      <div className="section-inner">
        <Reveal direction="up">
          <div className="section-header">
            <span className="section-kicker">Products</span>
            <h2 className="section-title">A premium coconut oil experience built around purity.</h2>
            <p className="section-lead">
              FlyOil Premium Coconut Oil is crafted to feel simple, trustworthy, and beautiful on
              the shelf while staying true to the clean quality families expect.
            </p>
          </div>
        </Reveal>

        <div className="products__layout">
          <Reveal direction="left" className="products__visualWrap">
            <div className="products__visual panel">
              <div className="products__halo" aria-hidden="true" />
              <img className="products__bottle" src={bottleImage} alt="FlyOil coconut oil bottle" />
              {/* <div className="products__tag glass-card">Cold pressed and chemical free</div> */}
            </div>
          </Reveal>

          <Reveal direction="right" className="products__cardWrap">
            <div className="products__card panel">
              <span className="products__eyebrow">Product Details</span>
              <h3>FlyOil Premium Coconut Oil</h3>
              <p className="products__intro">
                Rich aroma, clean texture, and a carefully refined process that keeps the oil pure
                and family-friendly from the first pour to the last drop.
              </p>

              <div className="products__features">
                {features.map((feature) => (
                  <div key={feature} className="products__feature">
                    <span className="products__featureDot" aria-hidden="true" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="products__quantity">
                <span>Quantity</span>
                <div className="products__quantityControl">
                  <button
                    type="button"
                    className="products__qtyButton"
                    onClick={() => updateQuantity(quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <strong>{quantity}</strong>
                  <button
                    type="button"
                    className="products__qtyButton"
                    onClick={() => updateQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="products__price">
                <div>
                  <span>1 Bottle</span>
                  <strong style={{color:'white'}}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(PRICE_PER_BOTTLE)}</strong>
                </div>
                <div>
                  <span>Total Price</span>
                  <strong style={{color:'white'}}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(totalPrice)}</strong>
                </div>
              </div>

              <div className="products__actions">
                <button type="button" className="btn btn-primary" onClick={handleAddToCart}>
                  Add to Cart
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleOrderNow}>
                  Order Now
                </button>
              </div>

              {toast ? (
                <div className="products__toast" role="status" aria-live="polite">
                  {toast}
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
