import { additionalResearchProjects, research } from '@/data/content';
import { ResearchStepPanel } from './ResearchStepPanel';
import './Research.css';

export function Research() {
  const { steps, facts, topic, summary } = research;
  const currentStatus = facts.find((fact) => fact.label === 'Status');
  const projectFacts = facts.filter((fact) => fact.label === 'Approach' || fact.label === 'Aim');

  return (
    <section className="research" id="research" aria-labelledby="rt">
      <h2 id="rt">Featured research</h2>
      <div className="rs">
        <div className="rs-side">
          {currentStatus && <p className="research-status"><span aria-hidden="true" />{currentStatus.value}</p>}
          <h3 id="amr">{topic}</h3>
          <p className="research-summary">{summary}</p>
          <dl className="research-facts">
            {projectFacts.map((fact) => (
              <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
            ))}
          </dl>
          <a className="research-project-link" href="/research-and-projects/#amr-review">
            View project details <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="rs-progress">
          <h3>Review progress</h3>
          <ol className="rs-steps">
            {steps.map((step, index) => (
              <ResearchStepPanel key={step.title} step={step} index={index} />
            ))}
          </ol>
        </div>
      </div>
      <div className="research-more">
        <div className="research-more-heading">
          <h3>Projects in development</h3>
          <a href="/research-and-projects/">Explore our research portfolio <span aria-hidden="true">→</span></a>
        </div>
        <ul className="research-project-list" role="list">
          {additionalResearchProjects.map((project) => (
            <li key={project.id}>
              <a href={`/research-and-projects/#${project.id}`}>
                <div>
                  <p className="research-project-status">{project.status}</p>
                  <h4>{project.title}</h4>
                  <p>{project.summary}</p>
                </div>
                <span className="research-project-arrow" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
