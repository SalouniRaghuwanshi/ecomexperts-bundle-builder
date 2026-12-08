export const money = (n) => `$${n.toFixed(2)}`;
export default function Price({ price, compareAt,className }) {
  return (
    <span className={className}>
      {compareAt > price && <s>{money(compareAt)}</s>}
      <strong>{money(price)}</strong>
    </span>
  );
}
