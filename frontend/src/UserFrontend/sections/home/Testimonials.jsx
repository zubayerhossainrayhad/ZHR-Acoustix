const reviews = [
  ['Deep bass and very comfortable.', 'Sample review 1'],
  ['Calls are clear even outside.', 'Sample review 2'],
  ['Battery lasts through my week.', 'Sample review 3'],
];
export default function Testimonials() {
  return (
    <section className="block center">
      <h2>Loved by listeners</h2>
      <div className="grid three">
        {reviews.map(([t, n]) => (
          <blockquote key={n}>
            ★★★★★<p>{t}</p>
            <small>{n}</small>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
