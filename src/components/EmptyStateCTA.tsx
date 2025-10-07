/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface EmptyStateCTAProps {
  icon: string;
  title: string;
  message: string;
  buttonText: string;
  onButtonClick: () => void;
}

export const EmptyStateCTA: React.FC<EmptyStateCTAProps> = ({ icon, title, message, buttonText, onButtonClick }) => {
  return (
    <div className="empty-state-cta-card">
      <div className="icon" aria-hidden="true">{icon}</div>
      <h3 className="title">{title}</h3>
      <p className="message">{message}</p>
      <button className="cta-button" onClick={onButtonClick}>
        {buttonText}
      </button>
    </div>
  );
};