import ProductCard from "./ProductCard.jsx";

export default function StepAccordion({
  step, index, total, open, onToggle, onNext, bundle
}) {
  const count = bundle.selectedCount(step);

  return (
    <section className={`step ${open ? "is-open" : ""}`}>

      <span className="step-kicker">
        Step {index + 1} of {total}
      </span>

      <hr className="step-divider" />

      <button
        type="button"
        className="step-head"
        aria-expanded={open}
        aria-controls={`panel-${step.id}`}
        onClick={onToggle}
      >
        <span className="step-title">
          <span className="step-icon" aria-hidden="true">◎</span>
          {step.title}
        </span>

        <span className="step-state">
          <em className="count">{count} selected</em>
          <span>{open ? "⌃" : "⌄"}</span>
        </span>
      </button>

      {open && (
        <div id={`panel-${step.id}`} className="step-body">
          <div className="grid">
            {step.products.map(p => (
              <ProductCard key={p.id} product={p} bundle={bundle} />
            ))}
          </div>

          {step.next && (
            <button className="btn btn-outline" onClick={onNext}>
              Next: {step.next}
            </button>
          )}
        </div>
      )}
    </section>
  );
}