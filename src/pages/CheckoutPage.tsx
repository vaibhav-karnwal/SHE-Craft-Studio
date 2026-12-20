
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import type { CartItem } from "../components/CartDrawer";
import { whatsappNumber } from "../data/data";

interface Props {
  items: CartItem[];
  onComplete: () => void;
}

export default function CheckoutPage({ items, onComplete }: Props) {
  const [payment, setPayment] = useState("upi");

  const total = items.reduce(
    (s, i) => s + i.product.price * i.quantity,
    0
  );

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const customer = {
      email: formData.get("email"),
      phone: formData.get("phone"),
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      address: formData.get("address"),
      city: formData.get("city"),
      state: formData.get("state"),
      pincode: formData.get("pincode"),
      country: formData.get("country"),
    };

    const productDetails = items
      .map(
        (item, index) =>
          `${index + 1}. ${item.product.name}\n` +
          `   Quantity: ${item.quantity}\n` +
          `   Price: ₹${item.product.price.toLocaleString("en-IN")}\n` +
          `   Subtotal: ₹${(
            item.product.price * item.quantity
          ).toLocaleString("en-IN")}`
      )
      .join("\n\n");

    const orderDate = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    const message = `
🛍️ *NEW ORDER - She Crafts Studio*

👤 *Customer Details*
Name: ${customer.firstName} ${customer.lastName}
Email: ${customer.email}
Phone: ${customer.phone}

📍 *Shipping Address*
Address: ${customer.address}
City: ${customer.city}
State: ${customer.state}
PIN Code: ${customer.pincode}
Country: ${customer.country}

📦 *Order Details*

${productDetails}

💰 *Total Amount: ₹${total.toLocaleString("en-IN")}*

💳 *Payment Method:* ${payment.toUpperCase()}

📅 *Order Date:* ${orderDate}

Thank you for your order! ❤️
    `.trim();

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    // Open WhatsApp with order details
    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    // Complete checkout
    onComplete();
  };

  if (!items.length) {
    return (
      <section className="page-section empty-state">
        <h2>Your bag is empty</h2>
        <Link className="button button-dark" to="/gifts">
          Shop gifts
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="page-hero">
        <p className="script-kicker">♡ one step closer ♡</p>
        <h1>Checkout</h1>
        <p>Tell us where to send the smiles.</p>
      </div>

      <form className="checkout-layout" onSubmit={submit}>
        <div className="checkout-form">

          <section className="form-panel">
            <h2>Contact information</h2>

            <label>
              Email address
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </label>

            <label>
              Phone number
              <input
                type="tel"
                name="phone"
                pattern="[0-9]{10}"
                placeholder="10-digit mobile number"
                required
              />
            </label>
          </section>

          <section className="form-panel">
            <h2>Shipping address</h2>

            <div className="form-two">
              <label>
                First name
                <input
                  name="firstName"
                  required
                  placeholder="First name"
                />
              </label>

              <label>
                Last name
                <input
                  name="lastName"
                  required
                  placeholder="Last name"
                />
              </label>
            </div>

            <label>
              Address
              <input
                name="address"
                required
                placeholder="House no., street, area"
              />
            </label>

            <div className="form-two">
              <label>
                City
                <input name="city" required placeholder="City" />
              </label>

              <label>
                State
                <input name="state" required placeholder="State" />
              </label>
            </div>

            <div className="form-two">
              <label>
                PIN code
                <input
                  name="pincode"
                  required
                  pattern="[0-9]{6}"
                  placeholder="6-digit PIN code"
                />
              </label>

              <label>
                Country
                <input
                  name="country"
                  required
                  defaultValue="India"
                />
              </label>
            </div>
          </section>

          <section className="form-panel">
            <h2>Payment method</h2>

            <label className="payment-option">
              <input
                type="radio"
                checked={payment === "upi"}
                onChange={() => setPayment("upi")}
              />
              UPI / QR payment <span>Demo</span>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                checked={payment === "card"}
                onChange={() => setPayment("card")}
              />
              Credit / Debit card <span>Demo</span>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                checked={payment === "cod"}
                onChange={() => setPayment("cod")}
              />
              Cash on delivery <span>Demo</span>
            </label>
          </section>

          <button
            className="button button-dark place-order"
            type="submit"
          >
            Place Order · ₹{total.toLocaleString("en-IN")}
          </button>
        </div>

        <aside className="order-summary">
          <h2>Your order</h2>

          {items.map((i) => (
            <div className="checkout-product" key={i.product.id}>
              <img src={i.product.image} alt={i.product.name} />

              <span>
                {i.product.name} × {i.quantity}
              </span>

              <b>
                ₹{(
                  i.product.price * i.quantity
                ).toLocaleString("en-IN")}
              </b>
            </div>
          ))}

          <hr />

          <div className="summary-total">
            <span>Total</span>
            <b>₹{total.toLocaleString("en-IN")}</b>
          </div>
        </aside>
      </form>
    </section>
  );
}
