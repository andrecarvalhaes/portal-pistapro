/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { KpiCard } from '../components/KpiCard';
import { mockNovidades, mockAgendaAoVivo, mockCronograma } from '../data';
import { UserProfile, RankedUser, DashboardStats } from '../types';
import { supabase } from '../supabaseClient';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { EmptyStateCTA } from '../components/EmptyStateCTA';

const getInitials = (name: string) => name.split(' ').map(n => n[0]).slice(0, 2).join('');

const RankingList = ({ frentistas }: { frentistas: RankedUser[] }) => {
    return (
        <div className="ranking-container">
            <div className="ranking-header">
                <span>Posição</span>
                <span>Colaborador</span>
                <span>Nota Média</span>
            </div>
            <ul className="ranking-list">
                {frentistas.map((user, index) => (
                    <li key={user.id} className="ranking-item">
                        <div className="ranking-position">
                            <span>{index + 1}</span>
                        </div>
                        <div className="ranking-user">
                            <div className="user-avatar small">{getInitials(user.name)}</div>
                            <span className="ranking-user-name">{user.name}</span>
                        </div>
                        <div className="ranking-grade">
                            <span className="grade-badge">{user.averageGrade.toFixed(1)}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export const DashboardView = ({ userProfile, handleOpenModal, dataVersion }: { userProfile: UserProfile; handleOpenModal: (type: 'gerente' | 'frentista') => void; dataVersion: number; }) => {
    const [activeTab, setActiveTab] = useState<'informacoes' | 'ranking'>('informacoes');
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [rankedFrentistas, setRankedFrentistas] = useState<RankedUser[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            if (!userProfile) return;
            setLoading(true);

            try {
                // 1. Fetch team members
                const { data: teamMembers, error: userError } = await supabase
                    .from('pp_usuarios')
                    .select('id, nome, nivel, avatar_url')
                    .eq('revendedor_id', userProfile.id);

                if (userError) throw userError;

                const frentistas = teamMembers.filter(u => u.nivel === 'frentista');
                const gerentes = teamMembers.filter(u => u.nivel === 'gerente');

                let notaMediaFrentistas = "--";
                let notaMediaGerentes = "--";
                let finalRankedFrentistas: RankedUser[] = [];

                if (teamMembers.length > 0) {
                    const userIds = teamMembers.map(u => u.id);

                    // 2. Fetch grades for all team members
                    const { data: notas, error: notasError } = await supabase
                        .from('pp_notas_provas')
                        .select('usuario_id, nota')
                        .in('usuario_id', userIds);
                    
                    if (notasError) throw notasError;

                    // 3. Process data
                    const notasMap = new Map<string, number[]>();
                    for (const nota of notas) {
                        if (!notasMap.has(nota.usuario_id)) {
                            notasMap.set(nota.usuario_id, []);
                        }
                        notasMap.get(nota.usuario_id)!.push(nota.nota);
                    }

                    const calculateAverage = (userList: typeof teamMembers): string => {
                        const allNotas: number[] = [];
                        userList.forEach(user => {
                            if (notasMap.has(user.id)) {
                                allNotas.push(...notasMap.get(user.id)!);
                            }
                        });
                        if (allNotas.length === 0) return "--";
                        const sum = allNotas.reduce((acc, curr) => acc + curr, 0);
                        return (sum / allNotas.length).toFixed(1);
                    };

                    notaMediaFrentistas = calculateAverage(frentistas);
                    notaMediaGerentes = calculateAverage(gerentes);

                    finalRankedFrentistas = frentistas.map(f => {
                        const userNotas = notasMap.get(f.id) || [];
                        const averageGrade = userNotas.length > 0
                            ? userNotas.reduce((a, b) => a + b, 0) / userNotas.length
                            : 0;
                        // FIX: The returned object must match the RankedUser type. The property `nome` from `f` is mapped to `name`.
                        return {
                            id: f.id,
                            name: f.nome,
                            avatar_url: f.avatar_url,
                            averageGrade,
                        };
                    }).sort((a, b) => b.averageGrade - a.averageGrade);
                }
                
                setStats({
                    frentistasCount: frentistas.length,
                    gerentesCount: gerentes.length,
                    notaMediaFrentistas,
                    notaMediaGerentes
                });
                setRankedFrentistas(finalRankedFrentistas);

            } catch (error) {
                console.error("Failed to load dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        loadDashboardData();
    }, [userProfile, dataVersion]);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
      <div>
        <h2 className="view-title">Início</h2>
        <div className="kpi-grid">
          <KpiCard title="Frentistas Cadastrados" value={stats?.frentistasCount ?? 0} />
          <KpiCard title="Nota Média Frentistas" value={stats?.notaMediaFrentistas ?? '--'} />
          <KpiCard title="Gerentes Cadastrados" value={stats?.gerentesCount ?? 0} />
          <KpiCard title="Nota Média Gerentes" value={stats?.notaMediaGerentes ?? '--'} />
        </div>

        <nav className="dashboard-nav">
            <button
                className={`dashboard-nav-button ${activeTab === 'informacoes' ? 'active' : ''}`}
                onClick={() => setActiveTab('informacoes')}
            >
                Informações
            </button>
            <button
                className={`dashboard-nav-button ${activeTab === 'ranking' ? 'active' : ''}`}
                onClick={() => setActiveTab('ranking')}
            >
                Ranking
            </button>
        </nav>
        
        {activeTab === 'informacoes' ? (
            <div className="dashboard-info-grid">
                <div className="info-card">
                    <h3 className="info-card-title">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h1.5M16.5 7.5h-1.5" />
                        </svg>
                        Novidades
                    </h3>
                    <ul className="info-list">
                        {mockNovidades.map(item => (
                            <li key={item.id} className="info-list-item">
                                <div className="news-item">
                                    <span className={`news-tag ${item.type.split(' ')[1].toLowerCase()}`}>{item.type}</span>
                                    <p className="news-title">{item.title}</p>
                                    <span className="news-date">{formatDate(item.date)}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="info-card">
                     <h3 className="info-card-title">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0h18M-4.5 12h27" />
                        </svg>
                        Agenda Ao Vivo
                    </h3>
                     <ul className="info-list">
                        {mockAgendaAoVivo.map(item => (
                            <li key={item.id} className="info-list-item">
                               <div className="agenda-item">
                                    <div className="agenda-date">
                                        <span className="agenda-day">{item.date}</span>
                                        <span className="agenda-time">{item.time}</span>
                                    </div>
                                    <div className="agenda-details">
                                        <p className="agenda-title">{item.title}</p>
                                        <span className="agenda-instructor">{item.instructor}</span>
                                    </div>
                               </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="info-card">
                     <h3 className="info-card-title">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m6.75 12-3-3m0 0-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                        </svg>
                        Cronograma de Lançamentos
                    </h3>
                     <ul className="info-list">
                        {mockCronograma.map(item => (
                            <li key={item.id} className="info-list-item">
                                <div className="cronograma-item">
                                    <p className="cronograma-title">{item.title}</p>
                                    <span className="cronograma-date">{item.releaseDate}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        ) : (
            rankedFrentistas.length > 0 ? (
                <RankingList frentistas={rankedFrentistas} />
            ) : (
                <EmptyStateCTA
                    icon="🚀"
                    title="Comece a capacitar seu time!"
                    message="Você ainda não cadastrou nenhum frentista. Comece agora a capacitar seu time e acompanhe a evolução deles aqui no dashboard."
                    buttonText="Cadastrar Frentistas"
                    onButtonClick={() => handleOpenModal('frentista')}
                />
            )
        )}

      </div>
    );
};