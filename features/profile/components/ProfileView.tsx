/**
 * ================================================================
 * FILE: ProfileView.tsx
 * ================================================================
 *
 * PURPOSE:
 * Candidate master profile container view with section tabs and edit modal triggers.
 *
 * FEATURES IMPLEMENTED:
 * - Header banner (`ProfileHeader`) with overall completion calculation (`calculateProfileCompletion`)
 * - Section filtering navigation tab bar (`All Sections`, `Personal`, `Education`, `Skills`, `Projects`, `Experience`, `Certificates`, `Profiles`, `Settings`)
 * - Tabbed or aggregated section views (`PersonalInfoSection`, `EducationSection`, `SkillsSection`, etc.)
 * - Profile editing modal (`EditProfileModal`) updating `profileData` state
 * - Settings update handler (`handleUpdateSettings`) and logout notification trigger
 * - Floating toast notifications (`Toast`)
 *
 * STATE MANAGEMENT:
 * - `profileData`: Active candidate profile object initialized from `initialMockProfile`
 * - `isEditModalOpen`: Modal visibility state
 * - `activeTab`: Section filter tab ID (`'all' | 'personal' | 'education' | 'skills' | ...`)
 * - `toastMessage` & `toastType`: Floating alert notification state
 *
 * DATA SOURCE:
 * - `initialMockProfile` (`src/features/profile/data/mockProfileData.ts`)
 * - `calculateProfileCompletion` (`src/features/profile/utils/profileUtils.ts`)
 *
 * IMPLEMENTATION STATUS:
 * Complete & Interactive Profile Container.
 * ================================================================
 */

import { useState } from 'react';
import { initialMockProfile } from '../data/mockProfileData';
import { calculateProfileCompletion } from '../utils/profileUtils';
import type { CompleteJobSeekerProfile, UserProfile } from '@/types/profile';
import { ProfileHeader } from './ProfileHeader';
import { PersonalInfoSection } from './PersonalInfoSection';
import { EducationSection } from './EducationSection';
import { SkillsSection } from './SkillsSection';
import { ProjectsSection } from './ProjectsSection';
import { ExperienceSection } from './ExperienceSection';
import { CertificatesSection } from './CertificatesSection';
import { ProfessionalProfilesSection } from './ProfessionalProfilesSection';
import { SettingsSection } from './SettingsSection';
import { EditProfileModal } from './EditProfileModal';
import { Toast } from '@/components/ui/Toast';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, User, GraduationCap, Cpu, Code2, Briefcase, Award, Share2, Settings } from 'lucide-react';

export const ProfileView = () => {
  const [profileData, setProfileData] = useState<CompleteJobSeekerProfile>(initialMockProfile);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'info' | 'warning' | 'error'>('success');

  // Calculates completion percentage dynamically based on state
  const completionPercentage = calculateProfileCompletion(profileData);

  // Updates candidate personal info state on edit modal save
  const handleSaveProfile = (updatedPersonalInfo: UserProfile) => {
    setProfileData((prev) => ({
      ...prev,
      personalInfo: updatedPersonalInfo,
    }));
    setToastType('success');
    setToastMessage('Profile details updated successfully!');
  };

  // Updates privacy and notification settings state
  const handleUpdateSettings = (newSettings: Partial<CompleteJobSeekerProfile['settings']>) => {
    setProfileData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...newSettings,
      },
    }));
    setToastType('info');
    setToastMessage('Settings preferences updated.');
  };

  // Mock logout notification trigger
  const handleLogoutTrigger = () => {
    setToastType('warning');
    setToastMessage('Logged out (Mock state: Auth system ready for Phase 3 integration).');
  };

  // Profile section navigation tab config
  const navigationTabs = [
    { id: 'all', label: 'All Sections', icon: User },
    { id: 'personal', label: 'Personal', icon: User },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Cpu },
    { id: 'projects', label: 'Projects', icon: Code2 },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'profiles', label: 'Profiles', icon: Share2 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Mobile & Desktop Navigation Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          backgroundColor: 'var(--glass-bg)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-color)',
          padding: '12px 16px',
        }}
      >
        <div
          style={{
            maxWidth: '1000px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <ArrowLeft size={16} />
              <span>Back to Overview</span>
            </Link>

            <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)' }}>
              Job Seeker Profile
            </h2>
          </div>

          <ThemeToggle />
        </div>
      </header>

      {/* Main Content Area */}
      <main
        style={{
          flex: 1,
          maxWidth: '1000px',
          width: '100%',
          margin: '0 auto',
          padding: '24px 16px 48px 16px',
          boxSizing: 'border-box',
        }}
      >
        {/* Profile Banner & Completion Header */}
        <ProfileHeader
          profile={profileData.personalInfo}
          completionPercentage={completionPercentage}
          onEditClick={() => setIsEditModalOpen(true)}
        />

        {/* Section Navigation Tabs for quick filtering / scrolling */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '12px',
            marginBottom: '24px',
            scrollbarWidth: 'none',
          }}
        >
          {navigationTabs.map((tab) => {
            const IconC = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: '999px',
                  fontSize: '13px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  border: `1px solid ${isActive ? 'var(--primary)' : 'var(--border-color)'}`,
                  backgroundColor: isActive ? 'var(--primary-subtle)' : 'var(--bg-secondary)',
                  color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                  transition: 'all 0.2s ease',
                }}
              >
                <IconC size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Sections Based on Active Tab */}
        {(activeTab === 'all' || activeTab === 'personal') && (
          <PersonalInfoSection profile={profileData.personalInfo} />
        )}

        {(activeTab === 'all' || activeTab === 'education') && (
          <EducationSection education={profileData.education} />
        )}

        {(activeTab === 'all' || activeTab === 'skills') && (
          <SkillsSection skills={profileData.skills} />
        )}

        {(activeTab === 'all' || activeTab === 'projects') && (
          <ProjectsSection projects={profileData.projects} />
        )}

        {(activeTab === 'all' || activeTab === 'experience') && (
          <ExperienceSection experience={profileData.experience} />
        )}

        {(activeTab === 'all' || activeTab === 'certificates') && (
          <CertificatesSection certificates={profileData.certificates} />
        )}

        {(activeTab === 'all' || activeTab === 'profiles') && (
          <ProfessionalProfilesSection profiles={profileData.professionalProfiles} />
        )}

        {(activeTab === 'all' || activeTab === 'settings') && (
          <SettingsSection
            settings={profileData.settings}
            onUpdateSettings={handleUpdateSettings}
            onLogoutTrigger={handleLogoutTrigger}
          />
        )}
      </main>

      {/* Modals & Toasts */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        profile={profileData.personalInfo}
        onSave={handleSaveProfile}
      />

      <Toast
        isVisible={Boolean(toastMessage)}
        message={toastMessage || ''}
        type={toastType}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
};

