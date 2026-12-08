import QuantityStepper from "./QuantityStepper.jsx";
import VariantSelector from "./VariantSelector.jsx";
import Price from "./Price.jsx";
import { img } from "../utils/img.js";

export default function ProductCard({ product, bundle }) {
  const activeId = bundle.getActive(product);
  const qty = bundle.getQty(product.id, activeId);
  const anySelected = bundle.lines.some((l) => l.product.id === product.id);
  return (
    <article className={`card ${anySelected ? "is-selected" : ""}`}>
      {product.badge && <span className="badge">{product.badge}</span>}
      <img src={img(product.image, activeId)} alt={product.title} loading="lazy" />
      <h4>{product.title}</h4>
      <p>{product.description} <a href="#learn-more">Learn More</a></p>
      {product.variants.length > 0 && (
        <VariantSelector variants={product.variants} activeId={activeId}
          onSelect={(vid) => bundle.setActive(product.id, vid)} />
      )}
      <div className="card-foot">
        <QuantityStepper value={qty} label={product.title}
          onChange={(n) => bundle.setQty(product.id, activeId, n)} />
        <Price price={product.price} compareAt={product.compareAt}  className="product-price"/>
      </div>
    </article>
  );
}
