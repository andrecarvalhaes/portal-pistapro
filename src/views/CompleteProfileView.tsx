/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

interface CompleteProfileViewProps {
  onProfileComplete: () => void;
}

export const CompleteProfileView: React.FC<CompleteProfileViewProps> = ({ onProfileComplete }) => {
  const [nomePosto, setNomePosto] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [quantidadeFrentistas, setQuantidadeFrentistas] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        throw new Error('Usuário não autenticado. Por favor, faça o login novamente.');
      }

      const { error: insertError } = await supabase
        .from('pp_usuarios')
        .insert({
          auth_user_id: user.id,
          nome: user.user_metadata.display_name,
          email: user.email,
          nome_posto: nomePosto,
          cnpj: cnpj.replace(/\D/g, ''),
          whatsapp: whatsapp.replace(/\D/g, ''),
          quantidade_frentistas: quantidadeFrentistas,
          nivel: 'revendedor',
          ativo: true,
          data_contratacao: new Date().toISOString(),
          valor_contrato: 0,
          escola_id: '00000000-0000-0000-0000-000000000001', // Default value for a new registration
        });

      if (insertError) {
        throw insertError;
      }

      // Success! Trigger the parent to reload the app state and show the dashboard.
      onProfileComplete();

    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro ao finalizar o cadastro. Entre em contato com o suporte.');
      setLoading(false);
    }
  };
  
  const formatCNPJ = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2')
      .slice(0, 18);
  };
  
  const formatWhatsapp = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/^(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .slice(0, 15);
  };


  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">Pista<span>Pró</span></div>
        <h1 className="auth-title">Precisamos de mais algumas informações</h1>
        <p className="auth-helper-text" style={{marginBottom: '1.5rem', marginTop: '-1.5rem', fontSize: '1rem'}}>
            Informe os dados do seu posto para finalizar o cadastro.
        </p>
        <form onSubmit={handleSubmit} className="auth-form">
          {error && <p className="error-message">{error}</p>}
          <div className="form-group">
            <label htmlFor="nomePosto">Nome do Posto</label>
            <input 
                type="text" 
                id="nomePosto" 
                value={nomePosto} 
                onChange={(e) => setNomePosto(e.target.value)} 
                placeholder="Ex: Auto Posto Veloz"
                required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="cnpj">CNPJ</label>
            <input 
                type="text" 
                id="cnpj" 
                value={cnpj} 
                onChange={(e) => setCnpj(formatCNPJ(e.target.value))} 
                placeholder="00.000.000/0000-00"
                required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="whatsapp">WhatsApp</label>
            <input
                type="tel"
                id="whatsapp"
                value={whatsapp}
                onChange={(e) => setWhatsapp(formatWhatsapp(e.target.value))}
                placeholder="(XX) XXXXX-XXXX"
                required
            />
          </div>
           <div className="form-group">
            <label htmlFor="quantidadeFrentistas">Quantidade de Frentistas</label>
            <input
                type="text"
                id="quantidadeFrentistas"
                value={quantidadeFrentistas}
                onChange={(e) => setQuantidadeFrentistas(e.target.value)}
                placeholder="Ex: 10"
                required
            />
          </div>
          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? <div className="button-spinner"></div> : 'Finalizar cadastro'}
          </button>
        </form>
      </div>
    </div>
  );
};