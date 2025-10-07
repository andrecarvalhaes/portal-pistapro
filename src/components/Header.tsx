/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { View, UserProfile } from '../types';
import { supabase } from '../supabaseClient';

export const Header = ({ 
    activeView, 
    setActiveView, 
    onGoHome,
    trialMessage,
    userProfile
}: { 
    activeView: View; 
    setActiveView: (view: View) => void; 
    onGoHome: () => void;
    trialMessage: string | null;
    userProfile: UserProfile | null;
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const profileSectionRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navItems: { id: View, label: string }[] = [
    { id: 'dashboard', label: 'Início' },
    { id: 'aulas', label: 'Aulas' },
    { id: 'minha-equipe', label: 'Minha Equipe' },
  ];

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  const initials = userProfile?.nome.split(' ').map(n => n[0]).slice(0, 2).join('') || '';
  const firstName = userProfile?.nome.split(' ')[0] || '';


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isDropdownOpen &&
        profileSectionRef.current &&
        !profileSectionRef.current.contains(event.target as Node) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <header className="app-header">
      <div className="logo" onClick={onGoHome} style={{cursor: 'pointer'}}>Pista<span>Pró</span></div>
      <nav className="nav-menu">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-button ${activeView === item.id ? 'active' : ''}`}
            onClick={() => setActiveView(item.id)}
            aria-current={activeView === item.id ? 'page' : undefined}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="header-right-side">
        {trialMessage && <div className="trial-badge">{trialMessage}</div>}

        <div ref={profileSectionRef} className="user-profile-section" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
            <span className="user-profile-name">{firstName}</span>
            <div 
              className="profile-button" 
              aria-label="User menu" 
            >
              {userProfile?.avatar_url ? (
                  <img src={userProfile.avatar_url} alt="Avatar do usuário" />
              ) : (
                  initials
              )}
            </div>
        </div>

        {isDropdownOpen && (
          <div ref={dropdownRef} className="profile-dropdown">
            <button className="dropdown-item subscribe" onClick={() => alert('Redirecting to checkout...')}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
              </svg>
              Assinar
            </button>
            <button className="dropdown-item logout" onClick={handleSignOut}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
              </svg>
              Sair
            </button>
          </div>
        )}
      </div>
    </header>
  );
};