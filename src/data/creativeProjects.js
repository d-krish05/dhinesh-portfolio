// Creative Corner content. Edit this file only. Kept separate from software projects on purpose.
//
// Work fields:  id (stable, unique), order, published, featured
//   title, typeLabel, summary
//   status        key from `projectStatuses` (src/data/projects.js): concept | concept-prototype | in-progress | completed,
//                 or null to show no status. Never guess: leave null when unknown.
//   facts         [{ label, value }]  only facts that were actually provided
//   links         [{ id, label, url }] shown only when `url` is a real URL
//   layout        optional: 'frame' (wide cinematic frame), 'left' (text left, art right), 'right' (art left, text right)
//   art           { motif: 'title-card' | 'wordmark' | 'waveform', lines?: [big, small] (wordmark only) }
//                 abstract artwork, NOT a screenshot, still or logo
//   image         optional path to REAL artwork/still in public/creative/ (replaces the abstract art)

import { projectStatuses } from './projects.js';

export { projectStatuses as creativeStatuses };

const creative = {
  title: 'Creative Corner',
  intro: 'A separate space for animation, music and production ideas, labelled honestly as concept, prototype or finished work.',
  worksTitle: 'Selected ideas and productions',
  works: [
    {
      id: 'creative-agnivan',
      order: 1, published: true, featured: true,
      title: 'AGNIVAN',
      typeLabel: 'Animation project',
      status: null, // completion is not stated in the brief; set when confirmed
      summary: 'A roughly three-minute 2D anime-style cinematic animation project.',
      facts: [
        { label: 'Format', value: '2D anime-style cinematic animation' },
        { label: 'Length', value: 'Roughly three minutes' },
      ],
      links: [],
      layout: 'frame',
      art: { motif: 'title-card' },
      image: '',
    },
    {
      id: 'creative-dhi-studios',
      order: 2, published: true, featured: false,
      title: 'DHI STUDIOS',
      typeLabel: 'Brand concept',
      status: 'concept',
      summary: 'Personal creative production brand concept.',
      facts: [{ label: 'Type', value: 'Personal creative production brand' }],
      links: [],
      layout: 'left',
      art: { motif: 'wordmark', lines: ['DHI', 'STUDIOS'] },
      image: '',
    },
    {
      id: 'creative-dhivibe',
      order: 3, published: true, featured: false,
      title: 'DHIVIBE',
      typeLabel: 'Application concept',
      status: 'concept',
      summary: 'Personal ad-free music application concept.',
      facts: [
        { label: 'Type', value: 'Personal music application' },
        { label: 'Focus', value: 'Ad-free music' },
      ],
      links: [],
      layout: 'right',
      art: { motif: 'waveform' },
      image: '',
    },
  ],
  interestsTitle: 'Creative interests',
  interests: [
    { id: 'interest-cinematic', label: 'Cinematic storytelling', order: 1, published: true },
    { id: 'interest-animation', label: 'Animation', order: 2, published: true },
    { id: 'interest-motion', label: 'Motion graphics', order: 3, published: true },
    { id: 'interest-vfx', label: 'VFX', order: 4, published: true },
    { id: 'interest-temple', label: 'Indian temple architecture', order: 5, published: true },
    { id: 'interest-music', label: 'Music experiences', order: 6, published: true },
    { id: 'interest-production', label: 'Creative production', order: 7, published: true },
  ],
  toolsTitle: 'Tools',
  // `icon` keys come from src/utils/techIcons.js; without one the tool shows a monogram.
  tools: [
    { id: 'tool-blender', name: 'Blender', icon: 'blender', order: 1, published: true },
    { id: 'tool-aftereffects', name: 'After Effects', monogram: 'Ae', order: 2, published: true },
    { id: 'tool-davinci', name: 'DaVinci Resolve', icon: 'davinci-resolve', order: 3, published: true },
  ],
};

export default creative;
