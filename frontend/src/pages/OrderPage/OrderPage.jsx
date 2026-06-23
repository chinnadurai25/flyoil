import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import bottleImage from '../../assets/images/flyoilbottel.png';
import './OrderPage.css';

const PRICE_PER_BOTTLE = 150;

const initialForm = (quantity = 1) => ({
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  quantity,
});

function SuccessIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm-1.1 14.3-4.2-4.2 1.8-1.8 2.4 2.4 4.8-4.8 1.8 1.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function OrderPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const initialQuantity = Math.max(1, Number(location.state?.quantity || 1));

  const [form, setForm] = useState(() => initialForm(initialQuantity));
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  useEffect(() => {
    setForm(initialForm(initialQuantity));
  }, [initialQuantity]);

  const totalPrice = useMemo(
    () => Math.max(1, Number(form.quantity || 1)) * PRICE_PER_BOTTLE,
    [form.quantity],
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === 'quantity' ? Math.max(1, Number(value || 1)) : value,
    }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.phone.trim()) {
      nextErrors.phone = 'Phone number is required.';
    } else if (!/^\d{10}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.address.trim()) nextErrors.address = 'Address is required.';
    if (!form.city.trim()) nextErrors.city = 'City is required.';
    if (!form.state.trim()) nextErrors.state = 'State is required.';
    if (!form.pincode.trim()) {
      nextErrors.pincode = 'Pincode is required.';
    } else if (!/^\d{6}$/.test(form.pincode.trim())) {
      nextErrors.pincode = 'Enter a valid 6-digit pincode.';
    }
    if (!form.quantity || Number(form.quantity) < 1) {
      nextErrors.quantity = 'Quantity must be at least 1.';
    }

    return nextErrors;
  };

  const handleCancel = () => {
    navigate('/');
  };

  const closeSuccess = () => {
    setIsSuccessOpen(false);
    navigate('/');
  };
const handleSubmit = async (event) => {
  event.preventDefault();
  setIsSubmitting(true);

  try {
    const orderResponse = await fetch("http://localhost:5000/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: totalPrice })
    });

    const orderData = await orderResponse.json();

    if (!orderResponse.ok) {
      throw new Error(orderData.error?.description || orderData.error || "Failed to create order");
    }

    console.log("ORDER DATA:", orderData);

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_SxqSdTVSMDLJfd", // frontend public key
      amount: orderData.amount,
      currency: orderData.currency,
      order_id: orderData.id,
      name: "FlyOil",
      description: "FlyOil Premium Coconut Oil",
      handler: function (response) {
        console.log("PAYMENT SUCCESS:", response);
        setIsSubmitting(false);
        setIsSuccessOpen(true);
      },
      prefill: {
        name: form.fullName,
        email: form.email,
        contact: form.phone,
      },
      notes: {
        address: form.address,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        quantity: form.quantity,
      },
      modal: {
        ondismiss: function() {
          setIsSubmitting(false);
        }
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', function (response) {
      console.error("PAYMENT FAILED:", response.error);
      alert(`Payment failed: ${response.error.description}`);
      setIsSubmitting(false);
    });
    rzp.open();
  } catch (error) {
    console.error("Order creation failed:", error);
    alert(error.message || "An error occurred while creating the order.");
    setIsSubmitting(false);
  }
};

  return (
    <main className="order-page page-shell">
      <div className="section-inner order-page__inner">
        <div className="order-page__header">
          <span className="section-kicker">Secure Order</span>
          <h1 className="section-title">Complete your FlyOil order in a few simple steps.</h1>
          <p className="section-lead">
            Share your details and we&apos;ll prepare your coconut oil order with a clean, premium,
            and personal checkout experience.
          </p>
        </div>

        <div className="order-page__layout">
          <aside className="order-summary panel">
            <div className="order-summary__art">
              <img src={bottleImage} alt="FlyOil Premium Coconut Oil bottle" />
            </div>

            <div className="order-summary__content">
              <span className="order-summary__eyebrow">FlyOil Premium Coconut Oil</span>
              <h2>Product Summary</h2>
              <p>
                Traditional extraction, premium packaging, and carefully balanced purity in every
                bottle.
              </p>

              <div className="order-summary__grid">
                <div>
                  <span>Price per bottle</span>
                  <strong>
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    }).format(PRICE_PER_BOTTLE)}
                  </strong>
                </div>
                <div>
                  <span>Selected quantity</span>
                  <strong>{form.quantity}</strong>
                </div>
                <div>
                  <span>Total price</span>
                  <strong>
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    }).format(totalPrice)}
                  </strong>
                </div>
                <div>
                  <span>Dispatch</span>
                  <strong>Within 24 hours</strong>
                </div>
              </div>

              <ul className="order-summary__notes">
                <li>Secure and professional order handling</li>
                <li>Fast confirmation through phone or email</li>
                <li>Family-friendly natural coconut oil</li>
              </ul>
            </div>
          </aside>

          <section className="order-form panel">
            <h2>Shipping Details</h2>
            <p>Enter the information below and we&apos;ll prepare your order for delivery.</p>

            <form className="order-form__grid" onSubmit={handleSubmit} noValidate>
              <label className="order-field order-field--full">
                <span>Full Name</span>
                <input
                  className="input"
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                />
                {errors.fullName ? <small>{errors.fullName}</small> : null}
              </label>

              <label className="order-field">
                <span>Phone Number</span>
                <input
                  className="input"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit phone"
                  inputMode="numeric"
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone ? <small>{errors.phone}</small> : null}
              </label>

              <label className="order-field">
                <span>Email</span>
                <input
                  className="input"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? <small>{errors.email}</small> : null}
              </label>

              <label className="order-field order-field--full">
                <span>Address</span>
                <textarea
                  className="textarea"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House number, street, area"
                  aria-invalid={Boolean(errors.address)}
                />
                {errors.address ? <small>{errors.address}</small> : null}
              </label>

              <label className="order-field">
                <span>City</span>
                <input
                  className="input"
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="City"
                  aria-invalid={Boolean(errors.city)}
                />
                {errors.city ? <small>{errors.city}</small> : null}
              </label>

              <label className="order-field">
                <span>State</span>
                <input
                  className="input"
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  placeholder="State"
                  aria-invalid={Boolean(errors.state)}
                />
                {errors.state ? <small>{errors.state}</small> : null}
              </label>

              <label className="order-field">
                <span>Pincode</span>
                <input
                  className="input"
                  type="text"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder="6-digit pincode"
                  inputMode="numeric"
                  aria-invalid={Boolean(errors.pincode)}
                />
                {errors.pincode ? <small>{errors.pincode}</small> : null}
              </label>

              <label className="order-field">
                <span>Quantity</span>
                <input
                  className="input"
                  type="number"
                  name="quantity"
                  min="1"
                  value={form.quantity}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.quantity)}
                />
                {errors.quantity ? <small>{errors.quantity}</small> : null}
              </label>

              <label className="order-field order-field--full">
                <span>Total Price</span>
                <input className="input" type="text" value={new Intl.NumberFormat('en-IN', {
                  style: 'currency',
                  currency: 'INR',
                  maximumFractionDigits: 0,
                }).format(totalPrice)} readOnly />
              </label>

              <div className="order-form__actions order-field--full">
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="order-spinner" aria-hidden="true" />
                      Placing Order...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
                <Link className="btn btn-outline" to={{ pathname: '/', hash: '#products' }}>
                  Review Products
                </Link>
              </div>
            </form>
          </section>
        </div>
      </div>

      {isSuccessOpen ? (
        <div className="order-modal" role="dialog" aria-modal="true" aria-labelledby="order-success-title">
          <div className="order-modal__card panel">
            <span className="order-modal__icon">
              <SuccessIcon />
            </span>
            <h2 id="order-success-title">Order placed successfully!</h2>
            <p>
              Thank you for choosing FlyOil. Your order has been received and our team will
              confirm it soon.
            </p>
            <div className="order-modal__actions">
              <button type="button" className="btn btn-primary" onClick={closeSuccess}>
                Back to Home
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setIsSuccessOpen(false)}>
                Stay Here
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
