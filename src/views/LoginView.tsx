/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

interface LoginViewProps {
  onSwitchToRegister: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } 
    // onAuthStateChange in App.tsx will handle successful login
    setLoading(false);
  };
  
  const handlePasswordReset = async () => {
      if (!email) {
          setError("Por favor, insira seu e-mail para redefinir a senha.");
          return;
      }
      setError(null);
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
      });

      if (error) {
          setError(error.message);
      } else {
          alert("Um link para redefinição de senha foi enviado para o seu e-mail.");
      }
  }

  return (
    <div className="auth-card">
      <div className="auth-logo">Pista<span>Pró</span></div>
      <h1 className="auth-title">Acessar Plataforma</h1>
      <form onSubmit={handleLogin} className="auth-form">
        {error && <p className="error-message">{error}</p>}
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Senha</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Sua senha"
            required
          />
        </div>
        <button type="submit" className="auth-button" disabled={loading}>
          {loading ? <div className="button-spinner"></div> : 'Entrar'}
        </button>
      </form>
      <div className="auth-links">
        <a
          href="#"
          onClick={(event) => {
            event.preventDefault();
            onSwitchToRegister();
          }}
        >
          Criar conta
        </a>
        <span className="separator">|</span>
        <a href="#" onClick={handlePasswordReset}>Esqueci minha senha</a>
      </div>
    </div>
  );
};