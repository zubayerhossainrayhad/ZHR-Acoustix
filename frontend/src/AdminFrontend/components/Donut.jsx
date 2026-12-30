const colors = ['#17120f', '#d8a787', '#8a5a44', '#f08a78', '#cbb8aa'];

// parts: [[label, value], ...]
export default function Donut({ title, parts }) {
  const total = parts.reduce((s, [, v]) => s + v, 0);
  let end = 0;
  const slices = parts.map(([, v], i) => {
    const start = end;
    end += total ? (v / total) * 100 : 0;
    return `${colors[i]} ${start}% ${end}%`;
  });
  return (
    <div className="af-box af-light af-pie-box">
      <h3>{title}</h3>
      <div
        className="af-pie"
        style={{ background: total ? `conic-gradient(${slices})` : '#ddd2c9' }}
      />
      <p className="af-keys">
        {parts.map(([label, v], i) => (
          <span key={label}>
            <i style={{ background: colors[i] }} />
            {label} {total ? Math.round((v / total) * 100) : 0}%
          </span>
        ))}
      </p>
    </div>
  );
}
