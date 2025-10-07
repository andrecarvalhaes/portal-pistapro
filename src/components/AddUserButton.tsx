/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export const AddUserButton = ({ userType, onClick }: { userType: string, onClick: () => void }) => (
    <button className="add-button" aria-label={`Cadastrar novo ${userType}`} onClick={onClick}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Cadastrar Novo {userType}
    </button>
);
