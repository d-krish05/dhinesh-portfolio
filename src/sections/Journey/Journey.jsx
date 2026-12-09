import Section from '../../components/common/Section.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import Reveal from '../../components/animations/Reveal.jsx';
import education, { journeyMeta } from '../../data/education.js';
import experience from '../../data/experience.js';
import certifications from '../../data/certifications.js';
import achievements from '../../data/achievements.js';
import { hasValue, selectPublished, selectVerified } from '../../utils/content.js';
import Timeline from './Timeline.jsx';
import EmptyNote from './EmptyNote.jsx';
import CertificationList from './CertificationList.jsx';
import AchievementList from './AchievementList.jsx';

// Mapping only: it reshapes data entries into the generic timeline format. No content lives here.
const fromEducation = (e) => ({
  id: e.id,
  title: e.degree,
  subtitle: e.institution,
  meta: [e.period, e.location].filter(hasValue).join(' · '),
  ghost: e.shortName,
  paragraphs: e.description,
  listTitle: education.subjectsTitle,
  list: selectPublished(e.subjects),
});

const fromExperience = (x) => ({
  id: x.id,
  title: x.role,
  subtitle: x.organization,
  meta: [x.type, x.period, x.location].filter(hasValue).join(' · '),
  paragraphs: hasValue(x.summary) ? [x.summary] : [],
  listTitle: 'Highlights',
  list: (x.highlights ?? []).map((h, i) => ({ id: `${x.id}-h${i}`, name: h })),
  tags: x.technologies,
});

/** One row of the section: sticky title on the left, content or an elegant empty note on the right. */
function Block({ id, title, children }) {
  return (
    <div className="grid gap-8 border-t border-line py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
      <h3 id={id} className="font-display text-2xl font-bold lg:sticky lg:top-28 lg:col-span-4 lg:self-start lg:text-3xl">{title}</h3>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </div>
  );
}

export default function Journey() {
  const edu = selectPublished(education.items).map(fromEducation);
  const exp = selectVerified(experience.items).map(fromExperience);
  const certs = selectVerified(certifications.items);
  const achs = selectVerified(achievements.items);

  const optional = [
    { key: 'experience', data: experience, filled: exp.length > 0, body: () => <Timeline entries={exp} /> },
    { key: 'certifications', data: certifications, filled: certs.length > 0, body: () => <CertificationList items={certs} /> },
    { key: 'achievements', data: achievements, filled: achs.length > 0, body: () => <AchievementList items={achs} /> },
  ];

  return (
    <Section id="journey" labelledBy="journey-title">
      <Reveal>
        <SectionHeading id="journey-title" title={journeyMeta.title} intro={journeyMeta.intro} />
      </Reveal>

      <div className="mt-14 lg:mt-20">
        {edu.length ? (
          <Block id="journey-education" title={education.title}>
            <Timeline entries={edu} />
          </Block>
        ) : null}

        {optional.map(({ key, data, filled, body }) => {
          if (filled) {
            return (
              <Block key={key} id={`journey-${key}`} title={data.title}>
                {body()}
              </Block>
            );
          }
          return data.showWhenEmpty === false ? null : <EmptyNote key={key} title={data.title} message={data.emptyMessage} />;
        })}
        <div className="border-t border-line" />
      </div>
    </Section>
  );
}
