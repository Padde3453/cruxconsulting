import { Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { customerReferences, type CustomerReference } from '@/data/references';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import './ReferencesSection.css';

const copy = {
  de: {
    title: 'Was unsere Kunden sagen',
    subtitle: 'Einblicke in die Zusammenarbeit mit Crux Consulting – direkt von unseren Kunden.',
  },
  en: {
    title: 'What our clients say',
    subtitle: 'Insights into working with Crux Consulting—straight from our clients.',
  },
};

function ReferenceCard({ item, language, duplicate }: {
  item: CustomerReference;
  language: 'de' | 'en';
  duplicate: boolean;
}) {
  return (
    <figure
      aria-hidden={duplicate || undefined}
      data-reference-id={item.id}
      className={`crux-reference-card flex shrink-0 flex-col rounded-2xl border border-gray-700 bg-gray-900 p-6 sm:p-7 ${duplicate ? 'crux-reference-duplicate' : ''}`}
    >
      <Quote aria-hidden="true" className="mb-4 h-7 w-7 shrink-0 text-brand-green" />
      <blockquote className="flex-1 text-base leading-relaxed text-white">
        <p>“{item.quote[language]}”</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-gray-700 pt-4">
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue/20 font-medium text-white">
          {item.name.charAt(0)}
        </span>
        <div className="min-w-0">
          <p className="font-medium text-white">{item.name}</p>
          {item.company && <p className="text-base text-gray-300">{item.company}</p>}
        </div>
      </figcaption>
    </figure>
  );
}

function ReferenceRow({ items, language, reverse }: {
  items: CustomerReference[];
  language: 'de' | 'en';
  reverse?: boolean;
}) {
  return (
    <div className={`crux-reference-row ${reverse ? 'crux-reference-row-reverse' : ''}`}>
      <div className="crux-reference-track">
        {[0, 1].map(group => (
          <div key={group} className="crux-reference-group" aria-hidden={group > 0 || undefined}>
            {/* Two sets per group cover the full container, even for the shorter row. */}
            {[0, 1].flatMap(set => items.map(item => (
              <ReferenceCard key={`${set}-${item.id}`} item={item} language={language} duplicate={group > 0 || set > 0} />
            )))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ReferencesSection() {
  const { i18n } = useTranslation();
  const language = i18n.language.startsWith('de') ? 'de' : 'en';
  const text = copy[language];
  const animation = useScrollAnimation(0.1);
  const firstRow = customerReferences.filter((_, index) => index % 2 === 0);
  const secondRow = customerReferences.filter((_, index) => index % 2 === 1);

  return (
    <section id="references" aria-labelledby="references-heading" className="crux-references relative py-20 sm:py-24">
      <div className={`mx-auto max-w-7xl px-6 transition-all duration-700 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${animation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div ref={animation.elementRef} className="mb-10 text-center">
          <h2 id="references-heading" className="mb-6 text-4xl font-bold text-white md:text-5xl">{text.title}</h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-300">{text.subtitle}</p>
        </div>
        <div className="crux-reference-rows space-y-6">
          <ReferenceRow items={firstRow} language={language} />
          <ReferenceRow items={secondRow} language={language} reverse />
        </div>
      </div>
    </section>
  );
}