
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

// In-memory only: navigation preserves completion; a full reload resets it.
let revealedThisPageLoad = false;
const SCROLL_DISTANCE = 1000;

const EinsteinQuoteSection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [geometry, setGeometry] = useState({ height: 0, top: 0 });
  const collapseScroll = useRef(false);
  const [active, setActive] = useState(false);
  const [complete, setComplete] = useState(revealedThisPageLoad);
  const [progress, setProgress] = useState(revealedThisPageLoad ? 1 : 0);
  const quote = `"${t('einstein.quote')}"`;
  const author = t('einstein.author');
  const total = quote.length + author.length;

  useLayoutEffect(() => {
    const image = imageRef.current;
    if (!image) return;
    const measure = () => {
      const height = image.getBoundingClientRect().height;
      // Center within the usable screen below the floating navigation.
      setGeometry({ height, top: (window.innerHeight - height + 120) / 2 });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(image);
    window.addEventListener('resize', measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const enable = () => {
      setActive(!reducedMotion.matches && !revealedThisPageLoad);
    };
    enable();
    reducedMotion.addEventListener('change', enable);
    return () => reducedMotion.removeEventListener('change', enable);
  }, []);

  useEffect(() => {
    if (!active || complete) return;
    const onScroll = () => {
      if (!sectionRef.current) return;
      const next = Math.min(1, Math.max(0, (geometry.top - sectionRef.current.getBoundingClientRect().top) / SCROLL_DISTANCE));
      setProgress(previous => Math.max(previous, next));
      if (next === 1) {
        revealedThisPageLoad = true;
        collapseScroll.current = true;
        setComplete(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [active, complete, geometry.top]);

  useLayoutEffect(() => {
    if (!complete || !collapseScroll.current) return;
    collapseScroll.current = false;
    // Remove the spent scroll runway without jumping past the following section.
    window.scrollTo({ top: Math.max(0, window.scrollY - SCROLL_DISTANCE), behavior: 'instant' });
  }, [complete]);

  const pinned = active && !complete;
  const fill = !active || complete ? 1 : progress;
  const renderLetters = (text: string, offset: number) => {
    let index = offset;
    return text.split(/(\s+)/).map((word, wordIndex) => {
      if (/^\s+$/.test(word)) {
        index += word.length;
        return word;
      }
      return <span className="inline-block" key={wordIndex}>{Array.from(word).map(letter => {
        const position = index++;
        const amount = Math.min(1, Math.max(0, fill * total - position));
        const color = [55, 65, 81].map((channel, channelIndex) =>
          Math.round(channel + ([237, 237, 234][channelIndex] - channel) * amount));
        return <span key={position} style={{ color: `rgb(${color.join(',')})` }}>{letter}</span>;
      })}</span>;
    });
  };

  return (
    <section ref={sectionRef} data-testid="einstein-section" data-reveal-complete={complete}
      className="relative"
      style={pinned && geometry.height ? { height: geometry.height + SCROLL_DISTANCE } : undefined}
    >
    <div ref={imageRef}
      className={`${pinned ? 'sticky' : 'relative'} py-32 flex items-center justify-center overflow-hidden`}
      style={{
        top: pinned ? geometry.top : undefined,
        minHeight: 'min(800px, 80svh)',
        backgroundImage: `url('/lovable-uploads/Computer_hand.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <blockquote className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
          <span className="sr-only">{quote}</span>
          <span aria-hidden="true" data-testid="einstein-quote">{renderLetters(quote, 0)}</span>
        </blockquote>
        <cite className="text-xl md:text-2xl text-gray-300 font-medium">
          <span className="sr-only">{author}</span>
          <span aria-hidden="true" data-testid="einstein-author">{renderLetters(author, quote.length)}</span>
        </cite>
      </div>
    </div>
    </section>
  );
};

export default EinsteinQuoteSection;
