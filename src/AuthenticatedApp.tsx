/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from './supabaseClient';
import { ShowToastFn } from './App';

// Components
import { Header } from './components/Header';
import { LoadingSpinner } from './components/LoadingSpinner';
import { RegistrationModal } from './components/RegistrationModal';
import { UserDetailsModal } from './components/UserDetailsModal';
import { MaterialDetailsModal } from './components/MaterialDetailsModal';

// Views
import { DashboardView } from './views/DashboardView';
import { AulasView } from './views/AulasView';
import { TeamView } from './views/TeamView';
import { LessonView } from './views/LessonView';
import { CompleteProfileView } from './views/CompleteProfileView';

// Data & Types
import { View, MaterialItem, CourseItem, Showcase, UserProfile } from './types';

interface AuthenticatedAppProps {
  showToast: ShowToastFn;
}

export const AuthenticatedApp: React.FC<AuthenticatedAppProps> = ({ showToast }) => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [gerentes, setGerentes] = useState<UserProfile[]>([]);
  const [frentistas, setFrentistas] = useState<UserProfile[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userTypeToAdd, setUserTypeToAdd] = useState<'gerente' | 'frentista' | null>(null);
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialItem | null>(null);
  const [selectedCourseInfo, setSelectedCourseInfo] = useState<{ course: CourseItem; showcase: Showcase; index: number; } | null>(null);
  const [trialMessage, setTrialMessage] = useState<string | null>(null);
  const [dataVersion, setDataVersion] = useState(0); // Used to force re-render of dashboard

  // This internal loading state is for view transitions, not initial load.
  const [isTransitioning, setIsTransitioning] = useState(false);

  const fetchTeam = useCallback(async (revendedorId: string) => {
    try {
      const { data, error } = await supabase
        .from('pp_usuarios')
        .select('*, pp_contratos(*)')
        .eq('revendedor_id', revendedorId);
      
      if (error) throw error;

      if (data) {
        setGerentes(data.filter(u => u.nivel === 'gerente'));
        setFrentistas(data.filter(u => u.nivel === 'frentista'));
      }
    } catch (error) {
      console.error('Error fetching team:', error);
      showToast('Não foi possível carregar a equipe.', 'error');
    }
  }, [showToast]);

  const fetchUserData = useCallback(async () => {
    setLoading(true);
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      await supabase.auth.signOut();
      setLoading(false);
      return;
    }
    
    try {
      // Try to fetch existing profile
      const { data: profileData, error: profileError } = await supabase
        .from('pp_usuarios')
        .select('*, pp_contratos(*)')
        .eq('auth_user_id', session.user.id)
        .single();

      if (profileData) {
        // Profile exists, set it and fetch the team
        const profile = profileData as UserProfile;
        setUserProfile(profile);
        await fetchTeam(profile.id);
      } else if (profileError && profileError.code === 'PGRST116') {
        // Profile not found (error code for zero rows). User needs to complete it.
        setUserProfile(null);
      } else if (profileError) {
        // Another unexpected error occurred while fetching profile
        throw profileError;
      }
    } catch (error) {
      console.error('Error fetching or creating user profile:', error);
      showToast('Erro ao carregar seus dados. Por favor, tente fazer o login novamente.', 'error');
      await supabase.auth.signOut();
    } finally {
      setLoading(false);
    }
  }, [fetchTeam, showToast]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => setIsTransitioning(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);


  useEffect(() => {
    const calculateTrialMessage = () => {
      if (!userProfile || !userProfile.pp_contratos) return;

      const trialContract = userProfile.pp_contratos.find(c => c.status === 'teste');

      if (trialContract && trialContract.data_fim) {
          const endDate = new Date(trialContract.data_fim);
          const now = new Date();
          endDate.setHours(0,0,0,0);
          now.setHours(0,0,0,0);

          const diffTime = endDate.getTime() - now.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays < 0) {
              setTrialMessage("Seu trial expirou");
          } else if (diffDays === 0) {
              setTrialMessage("Seu plano trial expira hoje");
          } else if (diffDays === 1) {
              setTrialMessage("Seu plano trial expira em 1 dia");
          } else {
              setTrialMessage(`Seu plano trial expira em ${diffDays} dias`);
          }
      }
    };

    calculateTrialMessage();
  }, [userProfile]);

  const handleOpenModal = (userType: 'gerente' | 'frentista') => {
    setUserTypeToAdd(userType);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setUserTypeToAdd(null);
  };

  const handleSelectUser = (user: UserProfile) => {
      setSelectedUser(user);
  };

  const handleCloseUserDetails = () => {
      setSelectedUser(null);
  };
  
  const handleSelectCourse = (course: CourseItem, showcase: Showcase, index: number) => {
    if (course.type === 'material') {
      setSelectedMaterial(course);
    } else {
      setIsTransitioning(true);
      setSelectedCourseInfo({ course, showcase, index });
      setActiveView('aulas');
    }
  };

  const handleCloseLesson = () => {
    setIsTransitioning(true);
    setSelectedCourseInfo(null);
  };

  const handleNavigateLesson = (direction: 'next' | 'prev') => {
      if (!selectedCourseInfo) return;
      const { showcase } = selectedCourseInfo;

      const videoLessons = showcase.courses.filter(c => c.type !== 'material');
      const currentIndex = videoLessons.findIndex(c => c.id === selectedCourseInfo.course.id);
      
      const newIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;

      if (newIndex >= 0 && newIndex < videoLessons.length) {
          const newCourse = videoLessons[newIndex];
          const originalIndex = showcase.courses.findIndex(c => c.id === newCourse.id);
          setIsTransitioning(true);
          setSelectedCourseInfo({
              course: newCourse,
              showcase: showcase,
              index: originalIndex
          });
      }
  };


  const handleSelectMaterial = (material: MaterialItem) => {
    setSelectedMaterial(material);
  };

  const handleCloseMaterialDetails = () => {
      setSelectedMaterial(null);
  };

  const handleAddUser = async (data: { name: string; email: string; whatsapp: string; }) => {
    const nivel = userTypeToAdd;
    if (!nivel || !userProfile) {
      showToast('Não foi possível identificar o revendedor.', 'error');
      return;
    }

    const { name, email, whatsapp } = data;

    try {
      // 1. Send Magic Link via OTP
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: 'https://portal-aulas-supabase-pista-pr-559976826898.us-west1.run.app/auth/callback',
        },
      });

      if (otpError) throw otpError;

      // 2. Create the user's profile in the pp_usuarios table, pending activation
      const numeroLimpo = whatsapp.replace(/\D/g, '');
      const numeroComDDI = numeroLimpo.startsWith('55') ? numeroLimpo : `55${numeroLimpo}`;

      const { error: insertError } = await supabase.from('pp_usuarios').insert({
        nome: name,
        email,
        whatsapp: numeroComDDI,
        nivel,
        revendedor_id: userProfile.id,
        escola_id: userProfile.escola_id,
        ativo: false, // User is inactive until they click the magic link
        data_contratacao: new Date().toISOString(),
      });

      if (insertError) throw insertError;

      // 3. Success
      showToast(
        `${nivel === 'gerente' ? 'Gerente' : 'Frentista'} cadastrado com sucesso! O link de acesso foi enviado para ${email}.`, 
        'success'
      );
      
      handleCloseModal();
      await fetchTeam(userProfile.id);
      setDataVersion(prev => prev + 1);

    } catch (err: any) {
      console.error('Erro ao cadastrar usuário:', err);
      let errorMessage = err.message || 'Erro ao cadastrar. Verifique os dados e tente novamente.';
      if (err.code === '23505') { // PostgreSQL unique violation on email
        errorMessage = 'Este e-mail já está cadastrado na sua equipe.';
      }
      showToast(errorMessage, 'error');
    }
  };


  const handleDeleteUser = async (userToDelete: UserProfile) => {
    if (!userProfile) return;

    if (window.confirm(`Tem certeza que deseja excluir ${userToDelete.nome}? Esta ação não pode ser desfeita.`)) {
        try {
            const { error } = await supabase
                .from('pp_usuarios')
                .delete()
                .eq('id', userToDelete.id);

            if (error) throw error;

            showToast('Colaborador excluído com sucesso!', 'success');
            await fetchTeam(userProfile.id);
            setDataVersion(prev => prev + 1);
        } catch (err: any) {
            console.error('Erro ao excluir usuário:', err);
            showToast(err.message || 'Não foi possível excluir o colaborador.', 'error');
        }
    }
  };


  const renderContent = () => {
    if (isTransitioning) {
        return <LoadingSpinner />;
    }

    if (selectedCourseInfo) {
        return <LessonView courseInfo={selectedCourseInfo} onClose={handleCloseLesson} onNavigate={handleNavigateLesson} />;
    }

    switch (activeView) {
      case 'dashboard':
        return <DashboardView dataVersion={dataVersion} userProfile={userProfile!} handleOpenModal={handleOpenModal} />;
      case 'aulas':
        return <AulasView onSelectCourse={handleSelectCourse} onSelectMaterial={handleSelectMaterial} />;
      case 'minha-equipe':
        return <TeamView 
            gerentes={gerentes}
            frentistas={frentistas}
            onAddUser={handleOpenModal}
            onSelectUser={handleSelectUser}
            onDelete={handleDeleteUser}
        />;
      default:
        return <DashboardView dataVersion={dataVersion} userProfile={userProfile!} handleOpenModal={handleOpenModal} />;
    }
  };

  const handleViewChange = (view: View) => {
    if (activeView === view && !selectedCourseInfo) return; // Avoid re-rendering same view
    setIsTransitioning(true);
    if (selectedCourseInfo) {
        setSelectedCourseInfo(null);
    }
    setActiveView(view);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!userProfile) {
    return <CompleteProfileView onProfileComplete={fetchUserData} />;
  }

  return (
    <>
      <Header 
        activeView={activeView} 
        setActiveView={handleViewChange} 
        onGoHome={() => handleViewChange('dashboard')}
        trialMessage={trialMessage}
        userProfile={userProfile}
      />
      <main className="main-content">
        {renderContent()}
      </main>
      {isModalOpen && userTypeToAdd && (
          <RegistrationModal 
            userType={userTypeToAdd}
            onClose={handleCloseModal}
            onRegister={handleAddUser}
          />
      )}
      {selectedUser && (
        <UserDetailsModal user={selectedUser} onClose={handleCloseUserDetails} />
      )}
      {selectedMaterial && (
        <MaterialDetailsModal material={selectedMaterial} onClose={handleCloseMaterialDetails} />
      )}
    </>
  );
};