export default function PageHead({ title, label, value, meters }) {
  return (
    <header className="af-head">
      <h1>{title}</h1>
      <div>
        <small>{label}</small>
        <b>{value}</b>
      </div>
      {meters.map(([name, percent]) => (
        <div className="af-meter" key={name}>
          <span>
            {name}
            <em>{percent}%</em>
          </span>
          <i>
            <u style={{ width: Math.min(percent, 100) + '%' }} />
          </i>
        </div>
      ))}
    </header>
  );
}
