import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login, logout } from './session.js';
import './login.css';
export default function Login() {
  const go = useNavigate();
  const [isNew, setNew] = useState(false);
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
    <div className="af-login zl">
      <div className="zl-art">
        <h1>
          ZHR
          <br />
          Acoustix
        </h1>
        <p>Sound made personal.</p>
        <span className="zl-ring" />
        <img src="/images/login.png" alt="Woman enjoying music on headphones" />
      </div>
      {user ? (
        <div className="af-form">
          <h2>Hi, {user.name}</h2>
          <button
            className="af-btn"
            onClick={() => {
              logout();
              setUser(null);
            }}
          >
            Log out
          </button>
          <Link to="/">Back to shop</Link>
        </div>
      ) : (
        <form className="af-form" onSubmit={submit}>
          <h2>{isNew ? 'Create account' : 'Welcome back'}</h2>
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
            <input name="password" type="password" minLength="6" required />
          </label>
          <p className="af-bad">{error}</p>
          <button className="af-btn">{isNew ? 'Sign up' : 'Log in'}</button>
          <button type="button" className="af-text" onClick={() => setNew(!isNew)}>
            {isNew ? 'I already have an account' : 'Create a buyer account'}
          </button>
          <Link to="/">Back to shop</Link>
        </form>
      )}
    </div>
  );
}
