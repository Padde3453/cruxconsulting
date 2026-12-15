import { useEffect, useRef, type CSSProperties } from 'react';
import { Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { customerReferences, type CustomerReference } from '@/data/references';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import './ReferencesSection.css';

const copy = {
  de: {
    title: 'Was unsere Kunden sagen',
    subtitle: 'Einblicke in die Zusammenarbeit mit Crux Consulting – direkt von unseren Kunden.',
    industriesLabel: 'Branchen, für die wir arbeiten',
    industries: ['Produktion', 'E-Commerce', 'Rechtsanwälte', 'Steuerberatung', 'Architektur', 'Bauwesen'],
  },
  en: {
    title: 'What our clients say',
    subtitle: 'Insights into working with Crux Consulting—straight from our clients.',
    industriesLabel: 'Industries we work with',
    industries: ['Manufacturing', 'E-commerce', 'Lawyers', 'Tax consultants', 'Architects', 'Construction'],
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
      // The stylesheet widens a card only when its quote exceeds the default card's capacity.
      style={{ '--reference-quote-length': item.quote[language].length } as CSSProperties}
      className={`crux-reference-card flex shrink-0 flex-col rounded-2xl border border-gray-700 bg-gray-900 ${duplicate ? 'crux-reference-duplicate' : ''}`}
    >
      <blockquote className="text-base leading-6 text-white">
        <p>
          <Quote aria-hidden="true" className="mr-2 inline h-5 w-5 -translate-y-1 text-brand-green" />
          “{item.quote[language]}”
        </p>
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-2 border-t border-gray-700 pt-3">
        <span aria-hidden="true" className="hidden h-8 w-8 shrink-0 sm:flex items-center justify-center rounded-full bg-brand-blue/20 text-sm font-medium text-white">
          {item.name.charAt(0)}
        </span>
        <p className="min-w-0 text-base leading-6 text-gray-300">
          <span className="font-medium text-white">{item.name}</span>
          {item.company && <> · {item.company}</>}
        </p>
      </figcaption>
    </figure>
  );
}

function ReferenceRow({ items, language, reverse }: {
  items: CustomerReference[];
  language: 'de' | 'en';
  reverse?: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const track = row.querySelector<HTMLElement>('.crux-reference-track');
    if (!track) return;
    let hovered = false;
    let focused = false;
    let drag: { id: number; x: number } | null = null;
    const animation = () => track.getAnimations()[0];
    const syncPlayback = () => {
      const current = animation();
      if (hovered || focused || drag) current?.pause();
      else current?.play();
    };
    // Change the running loop's time, not its transform: release resumes at the
    // dragged position, and wrapping either direction never exposes empty space.
    const move = (pixels: number) => {
      const current = animation();
      const distance = track.scrollWidth / 2;
      if (!current || !distance) return;
      const duration = Number(current.effect?.getTiming().duration);
      if (!duration) return;
      const time = Number(current.currentTime ?? 0) + pixels * duration / distance * (reverse ? 1 : -1);
      current.currentTime = ((time % duration) + duration) % duration;
    };
    const enter = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      hovered = true;
      syncPlayback();
    };
    const leave = () => { hovered = false; syncPlayback(); };
    const down = (event: PointerEvent) => {
      if (event.button !== 0 || !event.isPrimary || !animation()) return;
      if (event.pointerType === 'mouse') event.preventDefault();
      if (document.activeElement === row) row.blur();
      drag = { id: event.pointerId, x: event.clientX };
      row.setPointerCapture(event.pointerId);
      row.dataset.dragging = 'true';
      syncPlayback();
    };
    const pointerMove = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return;
      move(event.clientX - drag.x);
      drag.x = event.clientX;
    };
    const end = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return;
      drag = null;
      delete row.dataset.dragging;
      if (row.hasPointerCapture(event.pointerId)) row.releasePointerCapture(event.pointerId);
      syncPlayback();
    };
    const wheel = (event: WheelEvent) => {
      const delta = event.shiftKey ? event.deltaY : event.deltaX;
      if (!delta || (!event.shiftKey && Math.abs(event.deltaY) > Math.abs(delta)) || !animation()) return;
      event.preventDefault();
      move(-delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? row.clientWidth : 1));
    };
    const focus = () => { focused = row.matches(':focus-visible'); syncPlayback(); };
    const blur = () => { focused = false; syncPlayback(); };
    const key = (event: KeyboardEvent) => {
      if (!animation() || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? 240 : -240);
    };
    row.addEventListener('pointerenter', enter);
    row.addEventListener('pointerleave', leave);
    row.addEventListener('pointerdown', down);
    row.addEventListener('pointermove', pointerMove);
    row.addEventListener('pointerup', end);
    row.addEventListener('pointercancel', end);
    row.addEventListener('lostpointercapture', end);
    row.addEventListener('wheel', wheel, { passive: false });
    row.addEventListener('focus', focus);
    row.addEventListener('blur', blur);
    row.addEventListener('keydown', key);
    return () => {
      row.removeEventListener('pointerenter', enter);
      row.removeEventListener('pointerleave', leave);
      row.removeEventListener('pointerdown', down);
      row.removeEventListener('pointermove', pointerMove);
      row.removeEventListener('pointerup', end);
      row.removeEventListener('pointercancel', end);
      row.removeEventListener('lostpointercapture', end);
      row.removeEventListener('wheel', wheel);
      row.removeEventListener('focus', focus);
      row.removeEventListener('blur', blur);
      row.removeEventListener('keydown', key);
    };
  }, [reverse, language]);

  return (
    <div
      ref={rowRef}
      role="region"
      tabIndex={0}
      aria-label={language === 'de'
        ? `Kundenreferenzen, Reihe ${reverse ? 2 : 1}. Ziehen, wischen oder Pfeiltasten verwenden.`
        : `Client testimonials, row ${reverse ? 2 : 1}. Drag, swipe or use arrow keys.`}
      className={`crux-reference-row ${reverse ? 'crux-reference-row-reverse' : ''}`}
    >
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
          <ul aria-label={text.industriesLabel} className="crux-reference-industries mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
            {text.industries.map(industry => (
              <li key={industry} className="max-w-full min-w-0 rounded-full border border-gray-700 px-4 py-2 text-base leading-6 text-gray-300">
                {industry}
              </li>
            ))}
          </ul>
        </div>
        <div className="crux-reference-rows space-y-6">
          <ReferenceRow items={firstRow} language={language} />
          <ReferenceRow items={secondRow} language={language} reverse />
        </div>
      </div>
    </section>
  );
}