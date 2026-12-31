import { useState } from 'react';
import PageHead from '../components/PageHead.jsx';
import Donut from '../components/Donut.jsx';
import { useRemote } from '../data/store.js';
import { analyse } from '../data/complaints.js';
import { api } from '../../data/api.js';

const kinds = [
  'Damaged product',
  'Refund or return',
  'Late delivery',
  'Payment',
  'Other complaint',
];

export default function Complaints() {
  const [list, setList] = useRemote('messages');
  const [busy, setBusy] = useState(null);
  const change = (id, patch) => setList(list.map((m) => (m.id === id ? { ...m, ...patch } : m)));

  const add = (e) => {
    e.preventDefault();
    setList([
      { ...Object.fromEntries(new FormData(e.target)), id: Date.now(), done: false },
      ...list,
    ]);
    e.target.reset();
  };

  const aiReply = async (m) => {
    setBusy(m.id);
    try {
      const data = await api('/ai-reply', 'POST', { text: m.text });
      change(m.id, { reply: data.reply });
    } catch (error) {
      alert(error.message);
    }
    setBusy(null);
  };

  const found = list.filter((m) => analyse(m).type);
  const open = found.filter((m) => !m.done);
  const solved = found.length ? Math.round(((found.length - open.length) / found.length) * 100) : 0;

  return (
    <>
      <PageHead
        title="Complaints"
        label="Open complaints"
        value={open.length}
        meters={[
          ['Resolved', solved],
          [
            'Messages with complaint',
            list.length ? Math.round((found.length / list.length) * 100) : 0,
          ],
        ]}
      />
      <div className="af-inbox">
        <div>
          <form className="af-box af-stack" onSubmit={add}>
            <h3>Check a message</h3>
            <input name="name" placeholder="Customer" required />
            <input name="email" type="email" placeholder="Email" required />
            <textarea name="text" rows="4" placeholder="Paste the message here" required />
            <button className="af-btn">Find complaint</button>
          </form>
          <Donut
            title="Complaint types"
            parts={kinds.map((k) => [k, found.filter((m) => analyse(m).type === k).length])}
          />
        </div>
        <div>
          {list.map((m) => {
            const { type, draft } = analyse(m);
            const reply = m.reply ?? draft;
            return (
              <div className="af-box" key={m.id}>
                <span className="af-dot">{m.name[0]}</span>
                <span className={'af-tag ' + (type && !m.done ? 'Overdue' : 'Paid')}>
                  {m.done ? 'Resolved' : type || 'Normal message'}
                </span>
                <h3>{m.name}</h3>
                <p className="af-quote">{m.text}</p>
                <label>
                  Draft reply
                  <textarea
                    rows="4"
                    value={reply}
                    onChange={(e) => change(m.id, { reply: e.target.value })}
                  />
                </label>
                <a
                  className="af-chip"
                  href={`mailto:${m.email}?subject=ZHR Acoustix support&body=${encodeURIComponent(reply)}`}
                >
                  Send by email
                </a>
                <button className="af-chip" disabled={busy !== null} onClick={() => aiReply(m)}>
                  {busy === m.id ? 'Writing…' : 'AI reply'}
                </button>
                <button className="af-chip" onClick={() => navigator.clipboard.writeText(reply)}>
                  Copy
                </button>
                <button className="af-chip" onClick={() => change(m.id, { done: !m.done })}>
                  {m.done ? 'Reopen' : 'Resolve'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}