import { useState } from 'react';
import { Pause, Play, Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { customerReferences, type CustomerReference } from '@/data/references';
import './ReferencesSection.css';

const copy = {
  de: {
    eyebrow: 'REFERENZEN',
    title: 'Was unsere Kunden sagen',
    subtitle: 'Einblicke in die Zusammenarbeit mit Crux Consulting – direkt von unseren Kunden.',
    pause: 'Referenzen pausieren',
    play: 'Referenzen weiterlaufen lassen',
    translation: '',
  },
  en: {
    eyebrow: 'CLIENT REFERENCES',
    title: 'What our clients say',
    subtitle: 'Insights into working with Crux Consulting—straight from our clients.',
    pause: 'Pause references',
    play: 'Resume references',
    translation: 'Translated from the original German customer statements.',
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
  const [paused, setPaused] = useState(false);
  const firstRow = customerReferences.filter((_, index) => index % 2 === 0);
  const secondRow = customerReferences.filter((_, index) => index % 2 === 1);

  return (
    <section id="references" aria-labelledby="references-heading" className="crux-references relative py-20 sm:py-24" data-paused={paused}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <p className="mb-4 text-sm font-medium tracking-[0.2em] text-brand-green">{text.eyebrow}</p>
          <h2 id="references-heading" className="mb-6 text-4xl font-bold text-white md:text-5xl">{text.title}</h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-300">{text.subtitle}</p>
          {text.translation && <p className="mt-3 text-sm text-gray-400">{text.translation}</p>}
          <button
            type="button"
            onClick={() => setPaused(value => !value)}
            className="crux-references-control mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-gray-600 bg-gray-900 px-5 py-2 text-base text-white transition-colors hover:border-brand-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green"
            aria-pressed={paused}
          >
            {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            {paused ? text.play : text.pause}
          </button>
        </div>
        <div className="crux-reference-rows space-y-6">
          <ReferenceRow items={firstRow} language={language} />
          <ReferenceRow items={secondRow} language={language} reverse />
        </div>
      </div>
    </section>
  );
}