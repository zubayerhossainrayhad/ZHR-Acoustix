import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import GoogleButton from '../components/ui/GoogleButton.jsx';
import { login, logout, googleLogin } from '../../AdminFrontend/auth/session.js';

export default function Login() {
  const go = useNavigate();
  const [isNew, setNew] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));

  const submit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const role = await login(f.email, f.password, f.name);
    if (role === 'wrong') return setError('Wrong email or password.');
    go(role === 'admin' ? '/admin' : '/');
  };

  return (
    <main className="uf-login">
      <section className="uf-art">
        <Link to="/" className="uf-brand">
          ZHR Acoustix
        </Link>
        <h2>
          Press play
          <br />
          on your world.
        </h2>
        <span className="uf-ring" />
        <img src="/images/login.webp" alt="Listening with wireless headphones" />
        <span className="uf-chip one">♫ Rich sound</span>
        <span className="uf-chip two">✓ Pay later</span>
      </section>

      <section className="uf-side">
        {user ? (
          <div className="uf-form">
            <h1>Hi, {user.name}</h1>
            <p>You are logged in.</p>
            <Link className="dark-btn" to="/">
              Go to shop
            </Link>
            <button
              className="line-btn"
              onClick={() => {
                logout();
                setUser(null);
              }}
            >
              Log out
            </button>
          </div>
        ) : (
          <form className="uf-form" onSubmit={submit}>
            <h1>{isNew ? 'Join us' : 'Welcome back'}</h1>
            <p>{isNew ? 'Create your buyer account.' : 'Log in to shop, save and pay later.'}</p>
            <div className="uf-tabs">
              <button type="button" className={isNew ? '' : 'on'} onClick={() => setNew(false)}>
                Log in
              </button>
              <button type="button" className={isNew ? 'on' : ''} onClick={() => setNew(true)}>
                Sign up
              </button>
            </div>
            {isNew && (
              <label>
                Name
                <input name="name" required />
              </label>
            )}
            <label>
              Email
              <input name="email" type="email" required />
            </label>
            <label>
              Password
              <input name="password" type={show ? 'text' : 'password'} minLength="6" required />
            </label>
            <button type="button" className="uf-show" onClick={() => setShow(!show)}>
              {show ? 'Hide' : 'Show'} password
            </button>
            {error && <p className="late">{error}</p>}
            <button className="dark-btn">{isNew ? 'Create account' : 'Log in'}</button>
            <GoogleButton onToken={(t) => googleLogin(t).then(go).catch((e) => setError(e.message))} />
            <Link to="/">← Back to shop</Link>
          </form>
        )}
      </section>
    </main>
  );
}
