// All projects live here. Edit this file only; the Projects section renders from it.
//
// Project fields
//   id (stable, unique) | order | published | featured
//   title | summary (card text) | description (array of paragraphs, detail view)
//   categories      filter ids from `projectFilters` below (a project can appear under several)
//   categoryLabel   the label shown on the card
//   status          key from `projectStatuses`, or null to show no status label (do not guess; leave null if unknown)
//   statusNote      optional sentence shown in the detail view
//   technologies    [{ name, icon? }]   icon = key from src/utils/techIcons.js
//   sections        optional detail blocks, each { id, title, type, ... }:
//                     type 'steps'  -> items: ['first', 'second', ...]
//                     type 'list'   -> items: ['...']
//                     type 'facts'  -> items: [{ label, value }]
//                     type 'scope'  -> implemented: ['...'], proposed: ['...']   (use to separate built from planned work)
//   links           [{ id, label, url }]  shown only when `url` is a real URL. Never put placeholder URLs here.
//   art             { motif: 'detect' | 'wallet' | 'classify' | 'schedule' | 'ledger', accent: 'violet' | 'blue' | 'mint' | 'coral' | 'lavender' }
//                   abstract cover artwork. It is NOT a screenshot.
//   image           optional path to a REAL screenshot in public/projects/ (replaces the artwork when set)

export const projectsMeta = {
  title: 'Projects',
  intro: 'Selected work across computer vision, machine learning, web and desktop applications.',
};

export const projectFilters = [
  { id: 'all', label: 'All', order: 1, published: true },
  { id: 'ai-ml', label: 'AI & ML', order: 2, published: true },
  { id: 'computer-vision', label: 'Computer Vision', order: 3, published: true },
  { id: 'web', label: 'Web Development', order: 4, published: true },
  { id: 'applications', label: 'Applications', order: 5, published: true },
];

// `tone` only picks the dot colour; the label always carries the meaning.
export const projectStatuses = {
  concept: { label: 'Concept', tone: 'coral', meaning: 'An idea or design that has not been built.' },
  'concept-prototype': { label: 'Concept & prototype', tone: 'blue', meaning: 'A concept with an early working prototype.' },
  'in-progress': { label: 'In progress', tone: 'violet', meaning: 'Being built now.' },
  completed: { label: 'Completed', tone: 'mint', meaning: 'Built and finished.' },
};

export const projects = [
  {
    id: 'project-intelliscript',
    order: 1, published: true, featured: true,
    title: 'IntelliScript',
    categories: ['computer-vision', 'ai-ml', 'applications'],
    categoryLabel: 'Tamil Handwriting Recognition / Deep Learning',
    status: 'in-progress',
    statusNote: 'Final-year capstone project currently in development.',
    summary: 'A deep learning-based system for Tamil handwritten document recognition and intelligent text correction.',
    description: [
      'IntelliScript is a capstone project focused on recognising Tamil handwritten documents and improving the recognised text through intelligent text correction.',
      'The planned workflow covers document input, image preprocessing, handwriting recognition, Tamil text extraction and correction. An AI-generated text detection feature has also been proposed and remains subject to the final project scope.',
    ],
    technologies: [
      { name: 'Python', icon: 'python' },
      { name: 'Deep Learning', icon: 'pytorch' },
      { name: 'Computer Vision', icon: 'opencv' },
      { name: 'Tamil OCR' },
    ],
    sections: [
      {
        id: 'intelliscript-pipeline', title: 'Planned workflow', type: 'steps',
        items: ['Tamil handwritten document input', 'Image preprocessing', 'Deep learning-based handwriting recognition', 'Tamil text extraction', 'Intelligent text correction', 'Corrected text output'],
      },
      {
        id: 'intelliscript-scope', title: 'Additional feature under consideration', type: 'list',
        items: ['AI-generated text detection on recognised text'],
      },
    ],
    links: [],
    art: { motif: 'detect', accent: 'mint' },
    image: '',
  },
  {
    id: 'project-vegetable-recognition',
    order: 2, published: true, featured: false,
    title: 'Indian Vegetable Recognition and Counting',
    categories: ['computer-vision', 'ai-ml'],
    categoryLabel: 'Computer Vision / AI & ML',
    status: null, // not stated in the brief: set to 'completed', 'in-progress' ... when you confirm it
    summary: 'A computer vision system for recognizing and counting Indian vegetables using digital image processing and YOLO detection.',
    description: ['A computer vision system for recognizing and counting Indian vegetables using digital image processing and YOLO detection.'],
    technologies: [
      { name: 'Python', icon: 'python' },
      { name: 'OpenCV', icon: 'opencv' },
      { name: 'PyTorch', icon: 'pytorch' },
      { name: 'Ultralytics YOLO', icon: 'yolo' },
      { name: 'Streamlit', icon: 'streamlit' },
    ],
    sections: [
      {
        id: 'veg-pipeline', title: 'Processing pipeline', type: 'steps',
        items: ['Grayscale conversion', 'CLAHE enhancement', 'Morphological processing', 'Morphology overlay', 'YOLO detection', 'Object counting', 'Evaluation'],
      },
      { id: 'veg-model', title: 'Model', type: 'facts', items: [{ label: 'Previously trained model', value: '35 classes' }] },
    ],
    links: [],
    art: { motif: 'detect', accent: 'violet' },
    image: '',
  },
  {
    id: 'project-finllet',
    order: 3, published: true, featured: false,
    title: 'Finllet',
    categories: ['web'],
    categoryLabel: 'Web Development / Finance',
    status: 'concept-prototype',
    statusNote: 'Finllet is a concept with a prototype. Which individual features are implemented and which are still proposed has not been marked yet.',
    summary: 'A personal finance wallet application concept and prototype.',
    description: ['A personal finance wallet application concept and prototype.'],
    technologies: [
      { name: 'React', icon: 'react' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
    sections: [
      { id: 'fin-focus', title: 'Focus areas', type: 'list', items: ['Wallet interface', 'Expense tracking', 'Transactions', 'Financial management'] },
      // When ready, replace the list above (or add alongside it) with:
      // { id: 'fin-scope', title: 'Scope', type: 'scope', implemented: ['...'], proposed: ['...'] },
    ],
    links: [],
    art: { motif: 'wallet', accent: 'blue' },
    image: '',
  },
  {
    id: 'project-dog-breed-classifier',
    order: 4, published: true, featured: false,
    title: 'Dog Breed Classifier',
    categories: ['ai-ml'],
    categoryLabel: 'AI & ML',
    status: null,
    summary: 'A deep learning image classification project using MobileNetV2 to recognize 17 dog breed categories.',
    description: ['A deep learning image classification project using MobileNetV2 to recognize 17 dog breed categories.'],
    technologies: [
      { name: 'Python', icon: 'python' },
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'Keras', icon: 'keras' },
      { name: 'MobileNetV2' },
    ],
    sections: [{ id: 'dog-model', title: 'Model', type: 'facts', items: [{ label: 'Architecture', value: 'MobileNetV2' }, { label: 'Categories', value: '17 dog breeds' }] }],
    links: [],
    art: { motif: 'classify', accent: 'coral' },
    image: '',
  },
  {
    id: 'project-ai-timetable-generator',
    order: 5, published: true, featured: false,
    title: 'AI Timetable Generator',
    categories: ['ai-ml'],
    categoryLabel: 'AI & Algorithms',
    status: null,
    summary: 'An automated timetable generator using Genetic Algorithm concepts.',
    description: ['An automated timetable generator using Genetic Algorithm concepts.'],
    technologies: [
      { name: 'Python', icon: 'python' },
      { name: 'Flask', icon: 'flask' },
      { name: 'Genetic Algorithm' },
    ],
    sections: [],
    links: [],
    art: { motif: 'schedule', accent: 'mint' },
    image: '',
  },
  {
    id: 'project-expense-tracker',
    order: 6, published: true, featured: false,
    title: 'Expense Tracker',
    categories: ['applications'],
    categoryLabel: 'Application Development',
    status: null,
    summary: 'A desktop expense management application.',
    description: ['A desktop expense management application.'],
    technologies: [
      { name: 'Java', icon: 'java' },
      { name: 'JavaFX' },
      { name: 'JDBC' },
      { name: 'MySQL', icon: 'mysql' },
    ],
    sections: [],
    links: [{ id: 'link-expense-github', label: 'View on GitHub', url: 'https://github.com/d-krish05/expense-tracker' }],
    art: { motif: 'ledger', accent: 'lavender' },
    image: '',
  },
];
