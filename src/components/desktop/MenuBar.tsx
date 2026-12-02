import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { links, profile } from '@/data/portfolio';
import { useLanguage } from '@/context/LanguageContext';

interface MenuBarProps {
  time: string;
}

export const MenuBar: React.FC<MenuBarProps> = ({ time }) => {
  const { language } = useLanguage();

  const formattedDate = new Intl.DateTimeFormat(language === 'ID' ? 'id-ID' : 'en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  return (
    <header className="macx-topbar">
      <div className="topbar-left">
        <span className="topbar-username">{profile.name}</span>
      </div>
      <div className="topbar-right">
        <div className="topbar-social-group">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-social-btn"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={13} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="topbar-social-btn"
            aria-label="Email"
          >
            <Mail size={13} />
          </a>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-social-btn"
            aria-label="GitHub Profile"
          >
            <Github size={13} />
          </a>
        </div>
        <span className="topbar-divider" />
        <span className="topbar-date">{formattedDate}</span>
        <span className="topbar-clock">{time}</span>
      </div>
    </header>
  );
};
