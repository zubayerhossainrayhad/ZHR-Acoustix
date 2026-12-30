import { useState } from 'react';
export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="block soft center">
      <h2>Stay in the loop.</h2>
      {done ? (
        <p>Demo only: email will be saved after the backend is added.</p>
      ) : (
        <form
          className="news"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <input type="email" required placeholder="Your email" aria-label="Email" />
          <button className="dark-btn">Subscribe</button>
        </form>
      )}
    </section>
  );
}
