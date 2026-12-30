// items: [{ label, value, text }]
export default function Bars({ title, items }) {
  const max = Math.max(1, ...items.map((i) => Math.abs(i.value)));
  return (
    <div className="af-box af-accent">
      <h3>{title}</h3>
      <div className="af-bars">
        {items.map((item, n) => (
          <div key={n}>
            <strong>{item.text}</strong>
            <i
              style={{
                height: 24 + (Math.abs(item.value) / max) * 140,
                animationDelay: n * 80 + 'ms',
              }}
            />
            <small>{item.label}</small>
          </div>
        ))}
        {!items.length && <p>Nothing to show yet.</p>}
      </div>
    </div>
  );
}
