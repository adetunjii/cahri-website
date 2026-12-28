type ProfessionalLink = {
  label: string;
  href: string;
};

export const leadershipLinks: Record<string, ProfessionalLink[]> = {
  'damilola-olaoye': [
    { label: 'LinkedIn', href: 'https://uk.linkedin.com/in/damilola-quazeem-olaoye-7b0360158' },
    { label: 'University profile', href: 'https://www.bristol.ac.uk/people/person/Damilola-Olaoye-68eb3896-fbb0-4fb2-ae64-5c3d342fe1bc/' },
  ],
  'timileyin-oni': [
    { label: 'LinkedIn', href: 'https://ca.linkedin.com/in/timileyin-omolayo' },
  ],
  'esther-ilesanmi-ajisafe': [
    { label: 'LinkedIn', href: 'https://uk.linkedin.com/in/esther-ilesanmi-ajisafe-18955b181' },
  ],
  'kehinde-adeniji': [
    { label: 'Selected publication', href: 'https://pubmed.ncbi.nlm.nih.gov/41631014/' },
  ],
  'bisoye-durojaye': [
    { label: 'LinkedIn', href: 'https://ng.linkedin.com/in/bisoye-durojaye-6ba768214' },
    { label: 'ORCID', href: 'https://orcid.org/0000-0003-1805-574X' },
  ],
};
