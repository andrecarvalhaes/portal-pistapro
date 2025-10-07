/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { Session } from '@supabase/supabase-js';

// Views
import { LoginView } from './views/LoginView';
import { RegisterView } from './views/RegisterView';
import { AuthenticatedApp } from './AuthenticatedApp';
import { LoadingSpinner } from './components/LoadingSpinner';

export type ToastType = 'success' | 'error';
export type ShowToastFn = (message: string, type?: ToastType) => void;


const App = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{message: string, type: ToastType} | null>(null);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const showToast: ShowToastFn = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      {toast && <div className={`toast ${toast.type}`}>{toast.message}</div>}
      {!session ? (
        <div className="auth-container">
          {authView === 'login' ? (
            <LoginView onSwitchToRegister={() => setAuthView('register')} />
          ) : (
            <RegisterView onSwitchToLogin={() => setAuthView('login')} />
          )}
        </div>
      ) : (
        <AuthenticatedApp showToast={showToast} />
      )}
    </>
  );
};

export default App;