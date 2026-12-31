const reviews = [
  ['Deep bass and very comfortable.', 'Tanvir Ahmed'],
  ['Calls are clear even outside.', 'Nusrat Jahan'],
  ['Battery lasts through my week.', 'Sakib Hasan'],
];

export default function Testimonials() {
  return (
    <section className="block center">
      <h2>Loved by listeners</h2>
      <p>
        <small>Demo reviews with fictional names</small>
      </p>
      <div className="grid three">
        {reviews.map(([text, name]) => (
          <blockquote key={name}>
            ★★★★★
            <p>{text}</p>
            <small>{name}</small>
          </blockquote>
        ))}
      </div>
    </section>
  );
}