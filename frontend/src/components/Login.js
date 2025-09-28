import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase'; // Firebase configuration
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import SignInwithGoogle from './SignInwithGoogle';
import 'react-toastify/dist/ReactToastify.css';
import '../styles/login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // Loading state for submit button
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!email || !password) {
      toast.error('Please fill in all fields', { position: 'bottom-center' });
      return;
    }

    setLoading(true); // Set loading to true

    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success('Login Successful', { position: 'top-center' });
      navigate('/profile');
    } catch (error) {
      toast.error(error.message, { position: 'bottom-center' });
    } finally {
      setLoading(false); // Reset loading state
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} className="login-form" style={styles.content}>
        <h3 style={styles.title}>Smart Prep Login</h3>
        <h1 style={styles.subtitle}>Don’t just store papers — Understand, Learn, and Prepare with AI</h1>

        <div className="mb-3">
          <label htmlFor="email" style={styles.label}>Email address</label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email address"
            style={styles.input}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" style={styles.label}>Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-label="Password"
            style={styles.input}
          />
        </div>

        <div className="d-grid">
          <button type="submit" className="btn btn-primary" disabled={loading} style={styles.button}>
            {loading ? 'Loading...' : 'Submit'}
          </button>
        </div>

        <p className="forgot-password text-right" style={styles.registerLink}>
          New user? <a href="/register" style={styles.link}>Register Here</a>
        </p>

        <SignInwithGoogle />
      </form>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    width: '100vw',
    padding: '20px',
    background: 'linear-gradient(135deg, #1E1E2F 0%, #3A3A4D 100%)',
    color: '#FFFFFF',
    position: 'absolute',
    top: 0,
    left: 0,
    overflowY: 'auto', // Allows scrolling if content overflows
    textAlign: 'center',
  },
  content: {
    zIndex: 10,
    maxWidth: 400,
    width: '100%',
    backgroundColor: 'rgba(30, 30, 47, 0.85)',
    padding: '40px 30px',
    borderRadius: '15px',
    boxShadow: '0 8px 32px rgba(127, 90, 240, 0.5)',
    marginTop: '50px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '1.5rem',
    lineHeight: 1.2,
  },
  subtitle: {
    fontSize: '1.1rem',
    fontWeight: '500',
    marginBottom: '1.5rem',
    color: '#7F5AF0',
  },
  label: {
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  input: {
    padding: '12px',
    fontSize: '1rem',
    marginBottom: '1.5rem',
    borderRadius: '5px',
    border: '1px solid #ddd',
  },
  button: {
    padding: '14px 28px',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#1E1E2F',
    background: '#7F5AF0',
    border: 'none',
    borderRadius: '30px',
    cursor: 'pointer',
    boxShadow: '0 8px 15px rgba(127, 90, 240, 0.3)',
    transition: 'all 0.3s ease',
    userSelect: 'none',
    width: '100%',
  },
  buttonHover: {
    background: '#693dff',
    boxShadow: '0 15px 20px rgba(105, 61, 255, 0.4)',
    transform: 'translateY(-3px)',
  },
  registerLink: {
    marginTop: '1rem',
    color: '#ccc',
  },
  link: {
    color: '#7F5AF0',
    textDecoration: 'none',
  },
};

export default Login;
