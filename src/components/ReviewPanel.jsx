import { useState } from "react";
import QuantityStepper from "./QuantityStepper.jsx";
import Price, { money } from "./Price.jsx";
import { img } from "../utils/img.js";

export default function ReviewPanel({ bundle }) {
  const [msg, setMsg] = useState("");
  const { lines, groupOrder, total, original } = bundle;
  const savings = original - total;
  const flash = (t) => { setMsg(t); setTimeout(() => setMsg(""), 2500); };

  return (
    <aside className="review" aria-label="Your security system">
      <span className="text">Review</span> 
      <header>
        <h2>Your security system</h2>
        <p className="muted">Review your personalized protection system designed to keep what matters safe.</p>
      </header>

      <div className="review-body">
        <div className="review-lines">
          {groupOrder.map((g) => {
            const items = lines.filter((l) => l.group === g);
            if (!items.length) return null;
            return (
              <div key={g} className="group">
                <h3>{g}</h3>
                {items.map(({ product, variant, qty }) => (
                  <div className="line" key={product.id + (variant?.id || "")}>
                    <img src={img(product.image, variant?.id)} alt="" />
                    <span className="line-name">{product.title}{variant ? ` · ${variant.label}` : ""}</span>
                    <QuantityStepper value={qty} label={product.title}
                      onChange={(n) => bundle.setQty(product.id, variant?.id, n)} />
                    <Price price={product.price * qty} compareAt={product.compareAt * qty} className="price"/>
                  </div>
                ))}
              </div>
            );
          })}
          {lines.length === 0 && <p className="empty">Your system is empty. Pick a camera to get started.</p>}
          <div className="line ship"><span className="line-name">Fast Shipping</span><Price price={0} compareAt={7.99} className="price"/></div>
        </div>

        <div className="review-summary">
          <div className="guarantee">
            <span className="seal" aria-hidden="true">100%</span>
            <div><strong>30-day hassle-free returns</strong>
              <p className="muted">If you're not totally in love with the product, we will refund you 100%.</p></div>
          </div>
          <p className="muted small">Or pay over time with financing from $12/mo.</p>
          <div className="total">
            <span>Total</span>
            <span className="total-price">
              {savings > 0 && <span className="tag">Save {money(savings)}</span>}
              <Price price={total} compareAt={original} className="price"/>
            </span>
          </div>
          {savings > 0 && <p className="congrats">Congrats! You're saving {money(savings)} on your security system</p>}
          <button type="button" className="btn btn-primary" disabled={!lines.length}
            onClick={() => flash("Thanks! Checkout isn't connected in this prototype.")}>Checkout</button>
          <button type="button" className="link"
            onClick={() => flash(bundle.save() ? "System saved. It will be here when you come back." : "Couldn't save in this browser.")}>Save my system for later</button>
          <p role="status" className="toast">{msg}</p>
        </div>
      </div>
    </aside>
  );
}
