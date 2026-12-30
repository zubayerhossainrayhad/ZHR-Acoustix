const list = [
  ['◎', 'Premium Sound', 'Rich detail for daily listening.'],
  ['☆', 'Built for Comfort', 'Soft cushions for long hours.'],
  ['⚙', 'Smart Performance', 'Clear calls and easy control.'],
  ['➜', 'Free Delivery', 'On every order.'],
];
export default function Features() {
  return (
    <section className="features">
      {list.map(([i, t, d]) => (
        <div key={t}>
          <span>{i}</span>
          <div>
            <h4>{t}</h4>
            <p>{d}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
