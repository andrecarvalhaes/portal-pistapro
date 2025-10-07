/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile } from '../types';
import { AddUserButton } from '../components/AddUserButton';
import { UserTable } from '../components/UserTable';

export const TeamView = ({
    gerentes,
    frentistas,
    onAddUser,
    onSelectUser,
    onDelete
}: {
    gerentes: UserProfile[];
    frentistas: UserProfile[];
    onAddUser: (type: 'gerente' | 'frentista') => void;
    onSelectUser: (user: UserProfile) => void;
    onDelete: (user: UserProfile) => void;
}) => {
    const [activeTab, setActiveTab] = useState<'gerente' | 'frentista'>('gerente');

    const usersToShow = activeTab === 'gerente' ? gerentes : frentistas;
    const userType = activeTab;
    const title = activeTab === 'gerente' ? 'Gerente' : 'Frentista';

    const handleEditUser = (user: UserProfile) => {
        onSelectUser(user);
    };

    const handleCopyInviteLink = (user: UserProfile) => {
        // This is a placeholder link. In a real app, you'd generate a unique token.
        const inviteLink = `${window.location.origin}/invite?user=${user.id}`;
        navigator.clipboard.writeText(inviteLink).then(() => {
            alert(`Link de convite para ${user.nome} copiado para a área de transferência!`);
        }, () => {
            alert('Falha ao copiar o link.');
        });
    };

    return (
        <div>
            <div className="page-header">
                <h2 className="view-title">Minha Equipe</h2>
                <AddUserButton userType={title} onClick={() => onAddUser(userType)} />
            </div>

            <nav className="team-nav">
                <button
                    className={`team-nav-button ${activeTab === 'gerente' ? 'active' : ''}`}
                    onClick={() => setActiveTab('gerente')}
                >
                    Gerentes
                </button>
                <button
                    className={`team-nav-button ${activeTab === 'frentista' ? 'active' : ''}`}
                    onClick={() => setActiveTab('frentista')}
                >
                    Frentistas
                </button>
            </nav>
            
            <UserTable 
                users={usersToShow}
                onEdit={handleEditUser}
                onDelete={onDelete}
                onCopyInvite={handleCopyInviteLink}
            />
        </div>
    );
};