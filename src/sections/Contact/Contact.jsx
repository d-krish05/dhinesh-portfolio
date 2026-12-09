import Section from '../../components/common/Section.jsx';
import Reveal from '../../components/animations/Reveal.jsx';
import contact from '../../data/contact.js';
import ContactForm from './ContactForm.jsx';
import ContactChannels, { getChannels } from './ContactChannels.jsx';
import ContactArt from './ContactArt.jsx';

export default function Contact() {
  const channels = getChannels();
  const [first, ...rest] = contact.headingLines;

  return (
    <Section id="contact" labelledBy="contact-title" tone="tint">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="mb-6 flex items-center gap-3 font-display text-sm font-bold tracking-[0.22em] text-accent">
              <span className="h-px w-10 bg-accent/60" />
              {contact.eyebrow}
            </p>
            <h2 id="contact-title" className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold leading-[1.02] tracking-tight">
              <span className="block">{first}</span>
              {rest.map((line) => (
                <span key={line} className="serif-italic block pt-1 font-normal text-accent">{line}</span>
              ))}
            </h2>
            <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">{contact.intro}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactChannels channels={channels} />
          </Reveal>
          <ContactArt className="mt-12 hidden w-full max-w-[20rem] lg:block" />
        </div>

        <Reveal delay={0.1} className="lg:col-span-7 lg:mt-24">
          <ContactForm channels={channels} />
        </Reveal>
      </div>
    </Section>
  );
}
