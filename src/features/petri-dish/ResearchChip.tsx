import { amrReviewStatus } from '@/data/content';

export function ResearchChip() {
  return (
    <a className="chip" href="#research">
      <i className="dot" />
      <span>
        <b>Antimicrobial resistance</b>
        <small>{amrReviewStatus}</small>
      </span>
    </a>
  );
}
