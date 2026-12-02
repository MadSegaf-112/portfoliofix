import React from 'react';
import {
  ArrowRight,
  Brain,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Mail,
  Rocket,
  ShieldCheck,
  Sparkles,
  Telescope,
  Workflow,
} from 'lucide-react';
import type { AppId } from '@/types';
import { useLanguage } from '@/context/LanguageContext';
import { links } from '@/data/portfolio';

interface AboutAppProps {
  onOpenProject: (id: string) => void;
  onSelectWindow: (id: AppId) => void;
}

const FEATURED_PROJECT_ID = 'abna-commerce';

export const AboutApp: React.FC<AboutAppProps> = ({ onSelectWindow, onOpenProject: openProject }) => {
  const { t, data } = useLanguage();
  const {
    profile,
    services = [],
    projects = [],
    valueProps: valuePropositions = [],
    currentActivities = [],
    experiences = [],
  } = data || {};
  const featured = projects.find((p) => p.id === FEATURED_PROJECT_ID);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'code':
        return Code2;
      case 'shield':
        return ShieldCheck;
      default:
        return Layers;
    }
  };

  const getValuePropIcon = (iconName: string) => {
    switch (iconName) {
      case 'understand':
        return Brain;
      case 'build':
        return Code2;
      case 'review':
        return ShieldCheck;
      default:
        return Sparkles;
    }
  };

  const getActivityIcon = (iconName: string) => {
    switch (iconName) {
      case 'brain':
        return BrainCircuit;
      case 'rocket':
        return Rocket;
      case 'telescope':
        return Telescope;
      case 'briefcase':
        return BriefcaseBusiness;
      default:
        return Sparkles;
    }
  };

  return (
    <div className="macx-about-container">
      {/* 1. Hero: who I am, positioning, where to go next */}
      <div className="macx-about-header">
        <div className="macx-profile-photo-wrap">
          <img
            src="/images/meutama.jpeg"
            alt={profile.name}
            className="macx-profile-photo-img"
            loading="eager"
          />
        </div>

        <div className="macx-profile-intro">
          <h1 className="macx-profile-name">{profile.name}</h1>
          <span className="macx-profile-headline">{profile.role}</span>
          <p className="macx-profile-tagline">{profile.headline}</p>
          <p className="macx-profile-bio">{profile.bio}</p>
          <p className="macx-profile-bio">{profile.education}</p>

          <div className="macx-hero-actions">
            <button
              type="button"
              className="macx-hero-btn macx-hero-btn-primary"
              onClick={() => openProject(FEATURED_PROJECT_ID)}
            >
              {t('about.viewProjects')} <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className="macx-hero-btn"
              onClick={() => onSelectWindow('engineering')}
            >
              <Workflow size={14} /> {t('about.engineering')}
            </button>
            <button
              type="button"
              className="macx-hero-btn"
              onClick={() => onSelectWindow('contact')}
            >
              <Mail size={14} /> {t('about.contactMe')}
            </button>
          </div>

          <div className="macx-intro-divider" />

          <div className="macx-contact-handles">
            <a
              href={`mailto:${profile.email}`}
              className="macx-handle-link"
              title={`Email ${profile.email}`}
            >
              <Mail size={14} />
              <span>{profile.email}</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="macx-handle-link"
              title="LinkedIn Profile"
            >
              <ExternalLink size={14} />
              <span>{profile.linkedin}</span>
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="macx-handle-link"
              title="GitHub Profile"
            >
              <Github size={14} />
              <span>{links.githubLabel}</span>
            </a>
            {profile.resumeUrl && (
              <button
                type="button"
                onClick={() => onSelectWindow('resume')}
                className="macx-handle-link"
                title="Preview & Download CV (PDF)"
              >
                <FileText size={14} />
                <span>Resume (PDF)</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Featured production project */}
      {featured && (
        <div className="macx-section">
          <h2 className="macx-section-heading">{t('about.featured')}</h2>
          <article className="macx-featured-card">
            {featured.coverImage && (
              <img
                src={featured.coverImage}
                alt={`${featured.title} storefront`}
                className="macx-featured-img"
                loading="lazy"
                decoding="async"
              />
            )}
            <div className="macx-featured-body">
              <span className="macx-featured-status">
                <span className="macx-green-dot" /> {t('about.liveStatus')}
              </span>
              <h3 className="macx-featured-title">{featured.title}</h3>
              <p className="macx-featured-desc">{featured.summary}</p>
              {featured.tools && (
                <div className="macx-chip-row">
                  {featured.tools.map((tool) => (
                    <span key={tool} className="macx-chip">{tool}</span>
                  ))}
                </div>
              )}
              <div className="macx-hero-actions">
                <button
                  type="button"
                  className="macx-hero-btn macx-hero-btn-primary"
                  onClick={() => openProject(featured.id)}
                >
                  {t('about.readCaseStudy')} <ArrowRight size={14} />
                </button>
                <a
                  className="macx-hero-btn"
                  href={links.abna}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {links.abnaLabel} <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* 3. How I work */}
      <div className="macx-section">
        <div className="macx-section-header-block">
          <h2 className="macx-section-heading">{t('about.whatIDo')}</h2>
          <span className="macx-section-subheading">{t('about.whatIDoSub')}</span>
        </div>

        <div className="macx-value-flow-grid">
          {valuePropositions.map((item, index) => {
            const IconComp = getValuePropIcon(item.iconName);
            return (
              <React.Fragment key={item.id}>
                <div className="macx-value-card">
                  <div className="macx-value-card-header">
                    <div className="macx-value-icon-box">
                      <IconComp size={18} className="text-slate-800" />
                    </div>
                    <span className="macx-value-step">0{item.step}</span>
                  </div>
                  <h3 className="macx-value-title">{item.title}</h3>
                  <p className="macx-value-desc">{item.description}</p>
                </div>
                {index < valuePropositions.length - 1 && (
                  <div className="macx-value-arrow" aria-hidden="true">
                    <ArrowRight size={16} className="arrow-horizontal" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* 4. What I own */}
      <div className="macx-section">
        <h2 className="macx-section-heading">{t('about.services')}</h2>
        <div className="macx-services-grid">
          {services.map((service) => {
            const IconComponent = getServiceIcon(service.iconName);
            return (
              <div key={service.id} className="macx-service-card">
                <div className="macx-service-icon-box">
                  <IconComponent size={20} className="text-slate-700" />
                </div>
                <h3 className="macx-service-title">{service.title}</h3>
                <p className="macx-service-desc">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Selected projects */}
      <div className="macx-section">
        <div className="macx-section-header-row">
          <div>
            <h2 className="macx-section-heading">{t('projects.title')}</h2>
            <span className="macx-section-subheading">{t('about.projectsSub')}</span>
          </div>
          <button
            type="button"
            className="macx-section-action-link"
            onClick={() => onSelectWindow('projects')}
          >
            <span>{t('desktop.projects')}</span>
            <ExternalLink size={12} />
          </button>
        </div>
        <div className="macx-projects-grid">
          {projects.map((project, index) => (
            <React.Fragment key={project.id}>
              {index === 3 && <h3 className="macx-section-heading" style={{ gridColumn: '1 / -1' }}>{t('projects.additional')}</h3>}
            <article
              key={project.id}
              className="macx-project-card"
              onClick={() => openProject(project.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openProject(project.id);
                }
              }}
            >
              <div className="macx-project-cover-wrap">
                {project.coverImage && (
                  <img loading="lazy" decoding="async"
                    src={project.coverImage}
                    alt={project.title}
                    className="macx-project-cover-img"
                  />
                )}
              </div>
              <div className="macx-project-info">
                <h3 className="macx-project-title" title={project.title}>
                  {project.title}
                </h3>
                <span className="macx-project-category">{project.category}</span>
              </div>
            </article>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 6. Experience */}
      <div className="macx-section">
        <div className="macx-section-header-row">
          <div>
            <h2 className="macx-section-heading">{t('desktop.experience')}</h2>
            <span className="macx-section-subheading">{t('about.experienceSub')}</span>
          </div>
          <button
            type="button"
            className="macx-section-action-link"
            onClick={() => onSelectWindow('experience')}
          >
            <span>{t('experience.roles')}</span>
            <ExternalLink size={12} />
          </button>
        </div>

        <div className="macx-experience-list">
          {experiences.map((exp, index) => (
            <div key={exp.company} className="macx-experience-item">
              <div className="macx-experience-header-line">
                <h3 className="macx-experience-company">{exp.company}</h3>
                {exp.period && (
                  <span className="macx-experience-period">{exp.period}</span>
                )}
              </div>
              <span className="macx-experience-role">{exp.role}</span>
              {exp.description && (
                <p className="macx-experience-desc">{exp.description}</p>
              )}
              {index < experiences.length - 1 && (
                <div className="macx-experience-divider" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 7. Currently */}
      <div className="macx-section">
        <div className="macx-section-header-block">
          <h2 className="macx-section-heading">{t('about.currently')}</h2>
          <span className="macx-section-subheading">{t('about.currentlySub')}</span>
        </div>

        <div className="macx-currently-grid">
          {currentActivities.map((act) => {
            const ActIcon = getActivityIcon(act.iconName);
            return (
              <div
                key={act.id}
                className={`macx-currently-card ${
                  act.isFeatured ? 'macx-currently-featured' : ''
                }`}
              >
                <div className="macx-currently-top">
                  <div className="macx-currently-icon-box">
                    <ActIcon size={16} />
                  </div>
                  <span className="macx-currently-category">{act.category}</span>
                </div>
                <div className="macx-currently-body">
                  <h3 className="macx-currently-title">{act.title}</h3>
                  <p className="macx-currently-desc">{act.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
