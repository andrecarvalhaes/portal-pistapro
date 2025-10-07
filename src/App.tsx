/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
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
    <BrowserRouter>
      {toast && <div className={`toast ${toast.type}`}>{toast.message}</div>}
      <AppRoutes session={session} showToast={showToast} />
    </BrowserRouter>
  );
};

const AppRoutes: React.FC<{ session: Session | null; showToast: ShowToastFn; }> = ({ session, showToast }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!session) {
      if (location.pathname !== '/login' && location.pathname !== '/register') {
        navigate('/login', { replace: true });
      }
    } else if (location.pathname === '/login' || location.pathname === '/register') {
      navigate('/', { replace: true });
    }
  }, [session, location.pathname, navigate]);

  if (!session) {
    return (
      <div className="auth-container">
        <Routes>
          <Route path="/login" element={<LoginView onSwitchToRegister={() => navigate('/register')} />} />
          <Route path="/register" element={<RegisterView onSwitchToLogin={() => navigate('/login')} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/*" element={<AuthenticatedApp showToast={showToast} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;