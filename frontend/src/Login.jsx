import React, { useState } from 'react';
import { auth, signInWithEmailAndPassword } from './firebase-config';
import './Login.css'; // We'll create this CSS file next

const Login = ({ onSwitchToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Success - redirect will happen via auth state listener
    } catch (err) {
      setError(mapFirebaseError(err.code));
    } finally {
      setIsLoading(false);
    }
  };

  const mapFirebaseError = (code) => {
    switch(code) {
      case 'auth/invalid-email': return 'Invalid email format';
      case 'auth/user-not-found': return 'Email not registered';
      case 'auth/wrong-password': return 'Incorrect password';
      case 'auth/too-many-requests': return 'Too many attempts. Try later';
      default: return 'Login failed. Please try again';
    }
  };

  return (
    <div className="login">
      <img src="/assets/img/login-bg.png" alt="background" className="login__bg" />

      <form onSubmit={handleSubmit} className="login__form">
        <h1 className="login__title">Login</h1>

        {error && <div className="login__error">{error}</div>}

        <div className="login__inputs">
          <div className="login__box">
            <input
              type="email"
              placeholder="Email ID"
              required
              className="login__input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <i className="ri-mail-fill"></i>
          </div>

          <div className="login__box">
            <input
              type="password"
              placeholder="Password"
              required
              className="login__input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <i className="ri-lock-2-fill"></i>
          </div>
        </div>

        <div className="login__check">
          <div className="login__check-box">
            <input
              type="checkbox"
              className="login__check-input"
              id="user-check"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <label htmlFor="user-check" className="login__check-label">
              Remember me
            </label>
          </div>

          <a href="#" className="login__forgot">Forgot Password?</a>
        </div>

        <button
          type="submit"
          className="login__button"
          disabled={isLoading}
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>

        <div className="login__register">
          Don't have an account?{' '}
          <a href="#" onClick={(e) => { e.preventDefault(); onSwitchToSignup(); }}>
            Register
          </a>
        </div>
      </form>
    </div>
  );
};

export default Login;