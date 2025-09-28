import React, { useState } from 'react';
import { auth } from './firebase';  // Import the Firebase auth instance

const Signup = ({ switchToLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSignup = async () => {
    try {
      // Firebase signup with email and password
      await auth.createUserWithEmailAndPassword(email, password);
      setMessage("Signup successful!");
    } catch (error) {
      setMessage(`Error: ${error.message}`);
    }
  };

  return (
    <div className="auth-box">
      <h2>Signup</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleSignup}>Signup</button>
      <button onClick={switchToLogin}>Login</button>

      {message && <div className="message">{message}</div>}
    </div>
  );
};

export default Signup;
