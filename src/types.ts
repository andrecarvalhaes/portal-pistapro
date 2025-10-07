/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type View = 'dashboard' | 'aulas' | 'minha-equipe';

export type Course = {
  name: string;
  status: 'completed' | 'pending';
  grade?: number;
};

// This type is for the mock data structure
export type User = {
  id: string;
  name: string;
  email: string;
  role: 'gerente' | 'frentista';
  lastLogin: string;
  courses: Course[];
};

export type Contract = {
  id: number;
  data_fim: string;
  status: 'teste' | 'ativo' | 'inativo';
};

// This type represents the user profile from the pp_usuarios table
export type UserProfile = {
  id: string;
  auth_user_id: string;
  escola_id: string;
  revendedor_id?: string;
  nome: string;
  email: string;
  whatsapp?: string;
  avatar_url?: string;
  nome_posto?: string;
  cnpj?: string;
  nivel: 'revendedor' | 'gerente' | 'frentista';
  ativo: boolean;
  data_contratacao: string;
  valor_contrato: number;
  pp_contratos: Contract[];
};

export type Attachment = {
    name: string;
    url: string;
};

export type RecordedCourse = {
    type: 'recorded';
    id: string;
    title: string;
    shortTitle: string;
    thumbnail: string;
    description?: string;
    attachments?: Attachment[];
};

export type LiveCourse = {
    type: 'live';
    id: string;
    title: string;
    thumbnail: string;
    description?: string;
    attachments?: Attachment[];
};

export type MaterialItem = {
    type: 'material';
    id: string;
    title: string;
    description: string;
    thumbnail: string;
};

export type CourseItem = RecordedCourse | LiveCourse | MaterialItem;

export type Showcase = {
  title: string;
  courses: CourseItem[];
};

export type Novidade = {
    id: string;
    type: 'NOVO CURSO' | 'NOVA AULA' | 'NOVO MATERIAL';
    title: string;
    date: string;
};

export type AgendaItem = {
    id: string;
    title: string;
    instructor: string;
    date: string;
    time: string;
};

export type CronogramaItem = {
    id: string;
    title: string;
    releaseDate: string;
};

export type RankedUser = {
  id: string;
  name: string;
  avatar_url?: string;
  averageGrade: number;
};

export type DashboardStats = {
  frentistasCount: number;
  notaMediaFrentistas: string;
  gerentesCount: number;
  notaMediaGerentes: string;
};