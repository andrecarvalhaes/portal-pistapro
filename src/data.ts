/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, RecordedCourse, MaterialItem, Novidade, AgendaItem, CronogramaItem } from './types';

export const mockGerentes: User[] = [
  { id: 'g1', name: 'Ana Silva', email: 'ana.silva@example.com', role: 'gerente', lastLogin: '2024-07-28T10:00:00Z', courses: [
    { name: 'Gestão de Equipes', status: 'completed', grade: 95 },
    { name: 'Liderança Estratégica', status: 'completed', grade: 88 },
    { name: 'Análise de Desempenho', status: 'pending' },
  ]},
  { id: 'g2', name: 'Carlos Souza', email: 'carlos.souza@example.com', role: 'gerente', lastLogin: '2024-07-27T14:30:00Z', courses: [
    { name: 'Gestão de Equipes', status: 'completed', grade: 91 },
    { name: 'Liderança Estratégica', status: 'pending' },
    { name: 'Análise de Desempenho', status: 'pending' },
  ]},
  { id: 'g3', name: 'Mariana Costa', email: 'mariana.costa@example.com', role: 'gerente', lastLogin: '2024-07-29T09:15:00Z', courses: [
    { name: 'Gestão de Equipes', status: 'completed', grade: 98 },
    { name: 'Liderança Estratégica', status: 'completed', grade: 92 },
    { name: 'Análise de Desempenho', status: 'completed', grade: 85 },
  ]},
];

export const mockFrentistas: User[] = [
  { id: 'f1', name: 'João Pereira', email: 'joao.pereira@example.com', role: 'frentista', lastLogin: '2024-07-29T11:00:00Z', courses: [
    { name: 'Atendimento ao Cliente', status: 'completed', grade: 90 },
    { name: 'Segurança no Posto', status: 'completed', grade: 85 },
    { name: 'Vendas de Pista', status: 'pending' },
  ]},
  { id: 'f2', name: 'Beatriz Lima', email: 'beatriz.lima@example.com', role: 'frentista', lastLogin: '2024-07-10T18:00:00Z', courses: [
    { name: 'Atendimento ao Cliente', status: 'completed', grade: 75 },
    { name: 'Segurança no Posto', status: 'pending' },
    { name: 'Vendas de Pista', status: 'pending' },
  ]},
  { id: 'f3', name: 'Ricardo Alves', email: 'ricardo.alves@example.com', role: 'frentista', lastLogin: '2024-07-28T08:20:00Z', courses: [
    { name: 'Atendimento ao Cliente', status: 'completed', grade: 88 },
    { name: 'Segurança no Posto', status: 'completed', grade: 92 },
    { name: 'Vendas de Pista', status: 'completed', grade: 80 },
  ]},
];

export const mockRecordedCourses: RecordedCourse[] = [
    { type: 'recorded', id: 'c1', title: 'Bem-vindos!', shortTitle: "Bem-vindos!", thumbnail: 'https://images.unsplash.com/photo-1618335432328-963c6407a536?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60', description: 'Seja muito bem-vindo à plataforma Pista Pró! Nesta aula inicial, faremos um tour completo pelas funcionalidades e mostraremos como você pode começar sua jornada de aprendizado da melhor forma.' },
    { 
        type: 'recorded', 
        id: 'c2', 
        title: 'Localizando-se', 
        shortTitle: 'Localizando-se', 
        thumbnail: 'https://images.unsplash.com/photo-1618335432328-963c6407a536?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60',
        description: 'Nesta aula, vamos aprender a nos localizar dentro da plataforma Pista Pró, entendendo as principais seções e como tirar o máximo proveito de cada ferramenta disponível para o seu desenvolvimento.',
        attachments: [
            { name: 'Guia Rápido da Plataforma.pdf', url: '#' },
            { name: 'Glossário de Termos.docx', url: '#' }
        ]
    },
    { type: 'recorded', id: 'c3', title: 'Propósito', shortTitle: 'Propósito', thumbnail: 'https://images.unsplash.com/photo-1618335432328-963c6407a536?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60', description: 'Descubra o propósito por trás da metodologia Pista Pró e como ela pode transformar sua carreira e os resultados do seu posto.' },
    { type: 'recorded', id: 'c4', title: 'Pílula 1', shortTitle: 'Pílula 1', thumbnail: 'https://images.unsplash.com/photo-1618335432328-963c6407a536?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60' },
    { type: 'recorded', id: 'c5', title: 'Método Posto Lucrativo', shortTitle: 'Método Posto Lucrativo', thumbnail: 'https://images.unsplash.com/photo-1599491223594-3784a1413a0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60' },
    { type: 'recorded', id: 'c6', title: 'Pista Ao Vivo', shortTitle: 'Pista Ao Vivo', thumbnail: 'https://images.unsplash.com/photo-1575047248163-0387f54cbe45?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60' },
];

export const mockMaterials: MaterialItem[] = [
    { type: 'material', id: 'm1', title: 'Planilha de Custos', description: 'Uma planilha completa e automatizada para gerenciar os custos operacionais e administrativos do seu posto de combustível, ajudando a otimizar a lucratividade.', thumbnail: 'https://images.unsplash.com/photo-1554224155-1696413565d3?auto=format&fit=crop&w=800&q=60' },
    { type: 'material', id: 'm2', title: 'Ebook: Fidelização de Clientes', description: 'Um guia prático com as melhores estratégias de marketing e atendimento para construir um relacionamento duradouro com seus clientes e aumentar a recorrência.', thumbnail: 'https://images.unsplash.com/photo-1587293852726-70cdb15c2866?auto=format&fit=crop&w=800&q=60' },
    { type: 'material', id: 'm3', title: 'Checklist de Segurança', description: 'Um checklist detalhado para garantir que todas as normas de segurança do posto estão sendo seguidas, minimizando riscos para funcionários e clientes.', thumbnail: 'https://images.unsplash.com/photo-1616499370262-520786951a89?auto=format&fit=crop&w=800&q=60' },
];

export const mockNovidades: Novidade[] = [
    { id: 'n1', type: 'NOVO CURSO', title: 'Trilha "Meu Posto" já disponível!', date: '2024-08-01' },
    { id: 'n2', type: 'NOVA AULA', title: 'Aula "Gestão de Estoque" na Trilha da Revenda', date: '2024-07-28' },
    { id: 'n3', type: 'NOVO MATERIAL', title: 'Planilha de Metas para Frentistas', date: '2024-07-25' },
];

export const mockAgendaAoVivo: AgendaItem[] = [
    { id: 'a1', title: 'Mentoria em Grupo - Revenda Pró', instructor: 'Ricardo Matias', date: '15/08', time: '19:00' },
    { id: 'a2', title: 'Tira-dúvidas - Gerente Pró', instructor: 'Ana Silva', date: '22/08', time: '20:00' },
    { id: 'a3', title: 'Workshop de Vendas de Pista', instructor: 'Carlos Souza', date: '29/08', time: '19:30' },
];

export const mockCronograma: CronogramaItem[] = [
    { id: 'cr1', title: 'Nova Trilha: Marketing Digital para Postos', releaseDate: 'Setembro/2024' },
    { id: 'cr2', title: 'Curso Avançado de Gestão Financeira', releaseDate: 'Outubro/2024' },
    { id: 'cr3', title: 'Material: Guia de Lubrificantes', releaseDate: 'Novembro/2024' },
];
