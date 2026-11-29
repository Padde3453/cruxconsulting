/** Renders a service name with one highlighted word part (e.g. "Fill" in green, "Search" in blue). */
const ServiceName = ({ name, highlight, tone }: { name: string; highlight: string; tone: 'green' | 'blue' }) => {
  const i = highlight ? name.indexOf(highlight) : -1;
  if (i < 0) return <>{name}</>;
  const color = tone === 'green' ? 'text-brand-green' : 'text-brand-blue';
  return (
    <>
      {name.slice(0, i)}
      <span className={color}>{highlight}</span>
      {name.slice(i + highlight.length)}
    </>
  );
};

export default ServiceName;
