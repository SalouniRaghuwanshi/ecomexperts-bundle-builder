export default function VariantSelector({ variants, activeId, onSelect }) {
  return (
    <div className="chips" role="radiogroup" aria-label="Color">
      {variants.map((v) => (
        <button key={v.id} type="button" role="radio" aria-checked={v.id === activeId}
          className={`chip ${v.id === activeId ? "is-active" : ""}`} onClick={() => onSelect(v.id)}>
          <span className="swatch" style={{ background: v.swatch }} />
          {v.label}
        </button>
      ))}
    </div>
  );
}
