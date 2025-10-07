/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

interface RegisterViewProps {
  onSwitchToLogin: () => void;
}

export const RegisterView: React.FC<RegisterViewProps> = ({ onSwitchToLogin }) => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showConfirmationMessage, setShowConfirmationMessage] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: nome },
        },
      });

      if (authError) {
        let friendlyMessage = 'Ocorreu um erro ao criar sua conta. Tente novamente mais tarde.';
        if (authError.message.includes('User already registered')) {
            friendlyMessage = 'Este e-mail já está cadastrado. Tente fazer o login.';
        } else if (authError.message.includes('password should be at least 6 characters')) {
            friendlyMessage = 'A senha deve ter no mínimo 6 caracteres.';
        }
        setError(friendlyMessage);
        return;
      }
      
      if (data.user) {
        setShowConfirmationMessage(true);
      } else {
        setError('Não foi possível criar o usuário. Verifique os dados e tente novamente.');
      }
    } catch (err) {
      setError('Ocorreu um erro inesperado. Tente novamente mais tarde.');
    } finally {
      setLoading(false);
    }
  };

  if (showConfirmationMessage) {
    return (
      <div className="auth-card">
        <div className="auth-logo">Pista<span>Pró</span></div>
        <h1 className="auth-title">✅ Confirmação Necessária</h1>
        <p style={{ textAlign: 'center', lineHeight: 1.6, marginBottom: '2rem' }}>
          Enviamos um link de confirmação para <strong>{email}</strong>. Por favor, verifique seu e-mail (incluindo a caixa de spam) para ativar sua conta e poder acessar a plataforma.
        </p>
        <div className="auth-links">
          <a href="#" onClick={(e) => { e.preventDefault(); onSwitchToLogin(); }}>Ir para o Login</a>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-card">
      <div className="auth-logo">Pista<span>Pró</span></div>
      <h1 className="auth-title">Crie sua Conta</h1>
      <form onSubmit={handleRegister} className="auth-form">
        {error && <p className="error-message">{error}</p>}
        <div className="form-group">
          <label htmlFor="name">Nome Completo</label>
          <input type="text" id="name" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Senha</label>
          <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="confirm-password">Confirmar Senha</label>
          <input type="password" id="confirm-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
        </div>
        <button type="submit" className="auth-button" disabled={loading}>
          {loading ? <div className="button-spinner"></div> : 'Criar conta gratuita (7 dias)'}
        </button>
      </form>
      <div className="auth-helper-text">
        Sem cartão de crédito. Acesso completo por 7 dias.
      </div>
      <div className="auth-links">
        <a
          href="#"
          onClick={(event) => {
            event.preventDefault();
            onSwitchToLogin();
          }}
        >
          Já tem uma conta? Entrar
        </a>
      </div>
    </div>
  );
};