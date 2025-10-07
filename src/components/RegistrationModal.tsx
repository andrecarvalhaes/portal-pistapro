/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

type UserData = { name: string, email: string, whatsapp: string };

const UserInfoStep = ({ onNext, initialData, onBack }: { onNext: (data: UserData) => void; initialData: UserData; onBack: () => void; }) => {
    const [name, setName] = useState(initialData.name);
    const [email, setEmail] = useState(initialData.email);
    const [whatsapp, setWhatsapp] = useState(initialData.whatsapp);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        const cleanWhatsapp = whatsapp.replace(/\D/g, '');
        if (cleanWhatsapp.length < 10) {
            setError('Por favor, insira um número de WhatsApp válido.');
            return;
        }

        if (name && email && whatsapp) {
            onNext({ name, email, whatsapp });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="registration-form">
             {error && <p className="error-message">{error}</p>}
            <div className="form-group">
                <label htmlFor="name">Nome Completo</label>
                <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} placeholder="Digite o nome" required />
            </div>
            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Digite o e-mail" required />
            </div>
            <div className="form-group">
                <label htmlFor="whatsapp">WhatsApp</label>
                <input
                    type="tel"
                    id="whatsapp"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="(31) 99999-8888"
                    required
                 />
            </div>
            <div className="modal-footer">
                <button type="button" className="button-secondary" onClick={onBack}>Cancelar</button>
                <button type="submit" className="button-primary">Próximo</button>
            </div>
        </form>
    );
};

const PaymentStep = ({ onBack, onRegister, isLoading }: { onBack: () => void; onRegister: () => void; isLoading: boolean; }) => {
    return (
        <div className="payment-step">
            <h3 className="step-title">Escolha a forma de pagamento</h3>
            <div className="payment-options">
                <button className="payment-option">Cartão de Crédito</button>
                <button className="payment-option">Boleto Bancário</button>
                <button className="payment-option">Pix</button>
            </div>
            <div className="modal-footer">
                <button type="button" className="button-secondary" onClick={onBack} disabled={isLoading}>Voltar</button>
                <button type="button" className="button-primary" onClick={onRegister} disabled={isLoading}>
                   {isLoading ? <div className="button-spinner"></div> : 'Finalizar Cadastro'}
                </button>
            </div>
        </div>
    );
};

export const RegistrationModal = ({ userType, onClose, onRegister }: { userType: 'gerente' | 'frentista'; onClose: () => void; onRegister: (data: UserData) => Promise<void>; }) => {
    const [step, setStep] = useState(1);
    const [userData, setUserData] = useState({ name: '', email: '', whatsapp: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleNext = (data: UserData) => {
        setUserData(data);
        setStep(2);
    };

    const handleBack = () => {
        setStep(1);
    };

    const handleFinalRegister = async () => {
        setIsLoading(true);
        try {
            await onRegister(userData);
            // On success, the parent reloads the page.
            // On error, the parent shows a toast, and we stop the loading spinner here.
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Cadastrar Novo {userType === 'gerente' ? 'Gerente' : 'Frentista'}</h2>
                    <button className="modal-close-button" onClick={onClose}>&times;</button>
                </div>
                <div className="modal-content">
                    <p className="step-indicator">Passo {step} de 2</p>
                    {step === 1 && <UserInfoStep onNext={handleNext} initialData={userData} onBack={onClose} />}
                    {step === 2 && <PaymentStep onBack={handleBack} onRegister={handleFinalRegister} isLoading={isLoading} />}
                </div>
            </div>
        </div>
    );
};