import React from 'react';
import type { AppId } from '@/types';
import { AboutApp } from '@/apps/AboutApp';
import { ExperienceApp } from '@/apps/ExperienceApp';
import { ProjectsApp } from '@/apps/ProjectsApp';
import { GalleryApp } from '@/apps/GalleryApp';
import { ContactApp } from '@/apps/ContactApp';
import { ResumeApp } from '@/apps/ResumeApp';
import { EngineeringApp } from '@/apps/EngineeringApp';

interface WindowContentProps {
  selectedProjectId: string;
  mobileShowDetail: boolean;
  onOpenProject: (id: string) => void;
  onBackToProjects: () => void;

  activeWindow: AppId;
  onSelectWindow: (id: AppId) => void;
}

export const WindowContent: React.FC<WindowContentProps> = ({
  selectedProjectId,
  mobileShowDetail,
  onOpenProject,
  onBackToProjects,
  activeWindow,
  onSelectWindow,
}) => {
  switch (activeWindow) {
    case 'about':
      return <AboutApp onSelectWindow={onSelectWindow} onOpenProject={onOpenProject} />;
    case 'experience':
      return <ExperienceApp />;
    case 'projects':
      return <ProjectsApp selectedProjectId={selectedProjectId} mobileShowDetail={mobileShowDetail} onOpenProject={onOpenProject} onBackToProjects={onBackToProjects} />;
    case 'gallery':
    case 'skills':
      return <GalleryApp />;
    case 'contact':
      return <ContactApp />;
    case 'resume':
      return <ResumeApp />;
    case 'engineering':
      return <EngineeringApp />;
    default:
      return <AboutApp onSelectWindow={onSelectWindow} onOpenProject={onOpenProject} />;
  }
};
