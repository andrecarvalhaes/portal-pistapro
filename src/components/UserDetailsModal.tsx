/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { UserProfile } from '../types';

export const UserDetailsModal = ({ user, onClose }: { user: UserProfile, onClose: () => void }) => {
    const initials = user.nome.split(' ').map(n => n[0]).slice(0, 2).join('');

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container user-details-modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Ficha do Colaborador</h2>
                    <button className="modal-close-button" onClick={onClose}>&times;</button>
                </div>
                <div className="modal-content">
                    <div className="details-header">
                        <div className="user-avatar large">{initials}</div>
                        <div className="details-header-info">
                            <h3 className="details-name">{user.nome}</h3>
                            <p className="details-role">{user.nivel}</p>
                        </div>
                    </div>

                    <div className="details-section">
                        <h4 className="section-title">Dados Pessoais</h4>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>WhatsApp:</strong> {user.whatsapp || 'Não informado'}</p>
                        <p><strong>Data de Contratação:</strong> {new Date(user.data_contratacao).toLocaleDateString('pt-BR')}</p>
                        <p><strong>Status:</strong> {user.ativo ? 'Ativo' : 'Inativo'}</p>
                    </div>

                    {/* Performance and course sections can be re-added when this data is available */}
                </div>
            </div>
        </div>
    );
};