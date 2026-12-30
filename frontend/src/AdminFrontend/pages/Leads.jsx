import PageHead from '../components/PageHead.jsx';
import { useRemote, today } from '../data/store.js';

const state = (l) => (l.closed ? 'Closed' : l.date <= today() ? 'Follow up' : 'Waiting');

export default function Leads() {
  const [list, setList] = useRemote('leads');
  const change = (id, patch) => setList(list.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  const add = (e) => {
    e.preventDefault();
    setList([
      { ...Object.fromEntries(new FormData(e.target)), id: Date.now(), closed: false },
      ...list,
    ]);
    e.target.reset();
  };
  const by = (s) => list.filter((l) => state(l) === s);
  const percent = (s) => (list.length ? Math.round((by(s).length / list.length) * 100) : 0);

  return (
    <>
      <PageHead
        title="Leads"
        label="Follow up today"
        value={by('Follow up').length}
        meters={[
          ['Waiting', percent('Waiting')],
          ['Closed', percent('Closed')],
        ]}
      />
      <form className="af-box af-row" onSubmit={add}>
        <input name="name" placeholder="Name" required />
        <input name="phone" placeholder="Phone" required />
        <input name="interest" placeholder="Interested in" required />
        <input name="date" type="date" aria-label="Follow up on" required />
        <button className="af-btn">Add lead</button>
      </form>
      <div className="af-three af-board">
        {['Follow up', 'Waiting', 'Closed'].map((column) => (
          <div className={'af-box ' + (column === 'Follow up' ? 'af-accent' : '')} key={column}>
            <h3>
              {column} ({by(column).length})
            </h3>
            {by(column).map((l) => (
              <div className="af-ticket" key={l.id}>
                <span className="af-dot">{l.name[0]}</span>
                <b>{l.name}</b>
                <small>
                  {l.phone} · {l.interest} · {l.date}
                </small>
                {!l.closed && (
                  <>
                    <button className="af-chip" onClick={() => change(l.id, { date: today(3) })}>
                      Called, +3 days
                    </button>
                    <button className="af-chip" onClick={() => change(l.id, { closed: true })}>
                      Close
                    </button>
                  </>
                )}
              </div>
            ))}
            {!by(column).length && <p>Empty.</p>}
          </div>
        ))}
      </div>
    </>
  );
}
