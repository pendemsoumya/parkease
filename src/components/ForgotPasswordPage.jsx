import React, { useState } from 'react';

const ForgotPasswordPage = ({ onBack }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Password reset link sent to ${email}`);
    onBack();
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <button className="back-btn" onClick={onBack}>← Back</button>
          <h2>Forgot Password</h2>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>

          <button type="submit" className="login-btn">
            Send Reset Link
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          Remember your password?{' '}
          <button
            style={{ color: '#3b82f6', background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={onBack}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
