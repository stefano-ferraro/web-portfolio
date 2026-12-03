export default function Ticker({ items }) {
  return (
    <div className="ticker">
      <div className="ticker__track">
        <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
        <ul aria-hidden="true">{items.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </div>
  );
}
