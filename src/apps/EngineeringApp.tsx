import React from 'react';
import { ArrowDown, ArrowRight, Bot, CheckCircle2, Info, User } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { getEngineeringContent } from '@/data/engineering';

export const EngineeringApp: React.FC = () => {
  const { language } = useLanguage();
  const c = getEngineeringContent(language);

  return (
    <div className="macx-about-container eng-container">
      <header className="eng-header">
        <span className="eyebrow">{c.eyebrow}</span>
        <h1 className="eng-title">{c.title}</h1>
        <blockquote className="eng-principle">{c.principle}</blockquote>
      </header>

      {/* Workflow */}
      <section className="macx-section">
        <div className="macx-section-header-block">
          <h2 className="macx-section-heading">{c.workflowTitle}</h2>
          <span className="macx-section-subheading">{c.workflowSub}</span>
        </div>
        <ol className="eng-steps">
          {c.steps.map((step, i) => (
            <li
              key={step.title}
              className={`eng-step ${step.owner === 'ai' ? 'is-ai' : ''} ${step.decision ? 'is-decision' : ''}`}
            >
              <span className="eng-step-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="eng-step-body">
                <h3 className="eng-step-title">{step.title}</h3>
                <p className="eng-step-desc">{step.description}</p>
                <div className="eng-step-tags">
                  <span className={`eng-tag ${step.owner === 'ai' ? 'eng-tag-ai' : ''}`}>
                    {step.owner === 'ai' ? <Bot size={11} /> : <User size={11} />}
                    {c.ownerLabels[step.owner]}
                  </span>
                  {step.decision && <span className="eng-tag eng-tag-decision">{c.decisionLabel}</span>}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Architecture */}
      <section className="macx-section">
        <div className="macx-section-header-block">
          <h2 className="macx-section-heading">{c.archTitle}</h2>
          <span className="macx-section-subheading">{c.archSub}</span>
        </div>
        <div className="eng-arch" role="img" aria-label={`${c.arch.client} → ${c.arch.app} → ${c.arch.data}; ${c.arch.app} → ${c.arch.payment}, ${c.arch.shipping}`}>
          <div className="eng-arch-row">
            <div className="eng-node">{c.arch.client}</div>
            <ArrowRight size={16} className="eng-arrow" aria-hidden="true" />
            <div className="eng-node eng-node-main">
              <strong>{c.arch.app}</strong>
              <span>{c.arch.appDetail}</span>
            </div>
            <ArrowRight size={16} className="eng-arrow" aria-hidden="true" />
            <div className="eng-node">
              <strong>{c.arch.data}</strong>
              <span>{c.arch.dataDetail}</span>
            </div>
          </div>
          <ArrowDown size={16} className="eng-arrow eng-arrow-down" aria-hidden="true" />
          <div className="eng-arch-third">
            <span className="eng-arch-label">{c.arch.thirdParty}</span>
            <div className="eng-arch-row">
              <div className="eng-node eng-node-ext">{c.arch.payment}</div>
              <div className="eng-node eng-node-ext">{c.arch.shipping}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="macx-section">
        <div className="macx-section-header-block">
          <h2 className="macx-section-heading">{c.casesTitle}</h2>
          <span className="macx-section-subheading">{c.casesSub}</span>
        </div>
        <div className="eng-cases">
          {c.cases.map((cs, i) => (
            <article key={cs.title} className="eng-case">
              <span className="eng-case-num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="eng-case-title">{cs.title}</h3>
              <p className="eng-case-approach">{cs.approach}</p>
              <span className="eng-case-label">{c.evidenceLabel}</span>
              <ul className="eng-case-evidence">
                {cs.evidence.map((e) => (
                  <li key={e}>
                    <CheckCircle2 size={13} aria-hidden="true" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Testing */}
      <section className="macx-section">
        <div className="macx-section-header-block">
          <h2 className="macx-section-heading">{c.testingTitle}</h2>
          <span className="macx-section-subheading">{c.testingSub}</span>
        </div>
        <div className="eng-tests">
          {c.testTypes.map((tt) => (
            <div key={tt.title} className="eng-test">
              <h3 className="eng-test-title">{tt.title}</h3>
              <p className="eng-test-desc">{tt.description}</p>
            </div>
          ))}
        </div>
        <div className="eng-note">
          <Info size={16} aria-hidden="true" />
          <p>
            <strong>{c.testingStatusLabel}: </strong>
            {c.testingNote}
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section className="macx-section">
        <div className="macx-section-header-block">
          <h2 className="macx-section-heading">{c.capTitle}</h2>
          <span className="macx-section-subheading">{c.capSub}</span>
        </div>
        <div className="eng-caps">
          {c.capGroups.map((g) => (
            <div key={g.title} className="eng-cap-group">
              <h3 className="eng-cap-title">{g.title}</h3>
              <div className="macx-chip-row">
                {g.items.map((item) => (
                  <span key={item} className="macx-chip">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
