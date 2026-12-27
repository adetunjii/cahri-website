import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { pages } from '@/data/pages';
import './ContentPage.css';

export function ContentPage({ slug }: { slug: string }) {
  const page = Object.hasOwn(pages, slug) ? pages[slug] : undefined;
  useEffect(() => {
    document.title = (page?.title ?? 'Page not found') + ' | CAHRI';
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, [page]);
  if (!page) return (
    <main className="content-page sec">
      <h1>Page not found</h1>
      <p>The page you are looking for is not available.</p>
      <Button href="/">Return to the homepage</Button>
    </main>
  );
  const topic = new URLSearchParams(window.location.search).get('topic');
  const enquiryTopics: Record<string, string> = {
    researchers: 'Research collaboration',
    'health-institutions': 'Health institution partnership',
    policymakers: 'Policy and programme evaluation',
    'community-organisations': 'Community partnership',
    funders: 'Funding partnership',
    partnership: 'Institutional partnership',
    'learning-and-opportunities': 'Learning and opportunities',
  };
  return (
    <main className="content-page sec" data-page={slug}>
      <a className="content-home" href="/">Home</a>
      <h1>{page.title}</h1>
      <p className="content-lede">{page.intro}</p>
      {page.sections.map(section => (
        <section key={section.heading} id={section.id}>
          <h2>{section.heading}</h2>
          <div className="content-section-body">
            {section.details && (
              <dl className="content-details">
                {section.details.map(detail => (
                  <div key={detail.label}>
                    <dt>{detail.label}</dt>
                    <dd>{detail.text}</dd>
                  </div>
                ))}
              </dl>
            )}
            {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {section.items && (
              <ul className="content-list">
                {section.items.map(item => (
                  <li key={item.label ?? item.text}>
                    {item.label && <><strong>{item.label}:</strong>{' '}</>}
                    {item.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
      {page.links && <div className="content-actions">
        {page.links.map((link, index) => {
          const href = slug === 'contact' && link.href === 'mailto:cahri.research@gmail.com' && topic && Object.hasOwn(enquiryTopics, topic)
            ? link.href + '?subject=' + encodeURIComponent(enquiryTopics[topic])
            : link.href;
          return <Button key={link.href} href={href} variant={index === 0 ? 'solid' : 'ghost'}>{link.label}</Button>;
        })}
      </div>}
    </main>
  );
}
