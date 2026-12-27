import { research } from '@/data/content';
import { useScrollFocus } from '@/hooks/useScrollFocus';
import { ResearchRail } from './ResearchRail';
import { ResearchStepPanel } from './ResearchStepPanel';
import './Research.css';

export function Research() {
  const { steps, facts, title, topic, summary } = research;
  const { active, register } = useScrollFocus<HTMLElement>(steps.length);

  return (
    <section className="research" id="research" aria-labelledby="rt">
      <h2 id="rt">{title}</h2>
      <dl className="facts">
        {facts.map((f) => (
          <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
        ))}
      </dl>
      <div className="rs">
        <aside className="rs-side">
          <span className="tag"><i className="dot" />Research in progress</span>
          <h3 id="amr">{topic}</h3>
          <p>{summary} <a href="/research-and-projects/">View project details</a>.</p>
          <ResearchRail steps={steps} active={active} />
        </aside>
        <div className="rs-steps">
          {steps.map((s, i) => (
            <ResearchStepPanel key={s.title} ref={register(i)} step={s} index={i} total={steps.length} active={i === active} />
          ))}
        </div>
      </div>
    </section>
  );
}
