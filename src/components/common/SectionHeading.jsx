/** Editorial section heading. `id` is used by Section's aria-labelledby. */
export default function SectionHeading({ id, title, intro, align = 'left', className = '' }) {
  return (
    <header className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
      <h2 id={id} className="font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl">
        {title}
      </h2>
      {intro ? <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-muted">{intro}</p> : null}
    </header>
  );
}
