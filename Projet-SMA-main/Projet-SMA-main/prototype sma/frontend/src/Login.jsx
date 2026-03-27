import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';
import './Login.css';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      onLogin(email, password);
      setIsLoading(false);
    }, 1200);
  };

  const autofill = (testEmail, testPassword) => {
    setEmail(testEmail);
    setPassword(testPassword);
  };

  return (
    <div className="login-container">
      {/* Floating Circles */}
      <div className="login-circle login-circle-teal"></div>
      <div className="login-circle login-circle-blue"></div>
      <div className="login-circle login-circle-purple"></div>

      <div className="login-card">
        {/* Logo */}
        <div className="login-logo-container">
          <div className="login-logo-text">
            NET
            <span className="login-logo-i">
              I
              <div className="login-logo-carrots">
                <div className="login-carrot-red"></div>
                <div className="login-carrot-teal"></div>
              </div>
            </span>
            NFO
          </div>
          <span className="login-logo-subtitle">
            ÉCOLE D'ART ET DE TECHNOLOGIE
          </span>
          <div className="login-divider"></div>
        </div>

        {/* Title */}
        <div className="login-header">
          <h1 className="login-title">Connexion</h1>
          <p className="login-subtitle">Accédez à votre espace SMA</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label">Email</label>
            <div className="input-icon-wrapper">
              <Mail className="input-icon-left" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="votre@email.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Mot de passe</label>
            <div className="input-icon-wrapper">
              <Lock className="input-icon-left" size={20} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                className="input-icon-right"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="login-submit-btn"
            disabled={isLoading || !email || !password}
          >
            {isLoading ? (
              <>
                <Loader2 className="spinner" size={20} />
                <span>Connexion en cours...</span>
              </>
            ) : (
              'Se connecter'
            )}
          </button>
        </form>

        {/* Test Accounts Box */}
        <div className="test-accounts-box">
          <h3 className="test-accounts-title">🔑 Comptes de test</h3>
          
          <div className="test-row">
            <div className="test-info">
              <span className="test-badge badge-teal">Manager</span>
              <span className="test-cred">manager@pfe.com</span>
            </div>
            <button
              type="button"
              className="test-use-btn"
              onClick={() => autofill('manager@pfe.com', 'Manager123')}
            >
              Utiliser <ArrowRight size={14} />
            </button>
          </div>

          <div className="test-row">
            <div className="test-info">
              <span className="test-badge badge-blue">Développeur</span>
              <span className="test-cred">dev@pfe.com</span>
            </div>
            <button
              type="button"
              className="test-use-btn"
              onClick={() => autofill('dev@pfe.com', 'Dev123')}
            >
              Utiliser <ArrowRight size={14} />
            </button>
          </div>

          <div className="test-row">
            <div className="test-info">
              <span className="test-badge badge-purple">Client</span>
              <span className="test-cred">client@pfe.com</span>
            </div>
            <button
              type="button"
              className="test-use-btn"
              onClick={() => autofill('client@pfe.com', 'Client123')}
            >
              Utiliser <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="login-footer">
          NETINFO SMA © 2026 — NetInfo Nabeul
        </div>
      </div>
    </div>
  );
}
