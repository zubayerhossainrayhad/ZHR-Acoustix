import { useState } from 'react';
const faq = [
  ['How long does delivery take?', 'This is a demo answer: 2 to 5 days inside Bangladesh.'],
  ['Can I return a headphone?', 'Demo answer: within 7 days, unused and boxed.'],
  ['Is there a warranty?', 'Demo answer: 1 year on every model.'],
];
export default function Contact() {
  const [done, setDone] = useState(false);
  return (
    <main className="page">
      <section className="contact-head center">
        <small>CONTACT</small>
        <h1>Let’s talk about sound.</h1>
        <p>Questions, orders or complaints, we read them all.</p>
      </section>
      <div className="info">
        {[
          ['Email', 'zhracoustix@gmail.com'],
          ['Hours', 'Sat to Thu, 10am to 6pm'],
          ['Visit', 'Dhaka, Bangladesh'],
        ].map(([k, v]) => (
          <div key={k}>
            <small>{k}</small>
            <h3>{v}</h3>
          </div>
        ))}
      </div>
      <section className="contact-card">
        <img src="/images/contact.jpg" alt="" />
        {done ? (
          <div className="thanks">
            <h2>Thank you!</h2>
            <p>We received your message.</p>
            <button className="dark-btn" onClick={() => setDone(false)}>
              Write another
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <label>
              Name
              <input required />
            </label>
            <label>
              Email
              <input type="email" required />
            </label>
            <label>
              Topic
              <select>
                <option>Question</option>
                <option>Order</option>
                <option>Complaint</option>
              </select>
            </label>
            <label>
              Message
              <textarea rows="4" required />
            </label>
            <button className="dark-btn">Send message</button>
          </form>
        )}
      </section>
      <section className="block narrow">
        <h2 className="center">Common questions</h2>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
