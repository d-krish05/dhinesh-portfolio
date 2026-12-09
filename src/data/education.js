// Education and the Journey section heading. Edit this file only.
//
// Entry fields:  id (stable, unique), order, published
//   degree, shortName, institution                  from the brief
//   optional:   period ('' hides it), location ('' hides it), description (array of paragraphs),
//               subjects: [{ id, name, icon, order, published }]   icon keys: see src/utils/subjectIcons.js
// No dates, grades or honours are stored: none were provided. Add `period` only when you have the real dates.
//
// To add another entry copy the object below, give it a NEW unique id, and fill in real information.

export const journeyMeta = {
  title: 'Journey',
  intro: 'Education, academic recognition and learning experiences that have shaped my journey.',
};

const education = {
  title: 'Education',
  subjectsTitle: 'Relevant subjects',
  items: [
    {
      id: 'edu-bca-vit',
      order: 1,
      published: true,
      degree: 'Bachelor of Computer Applications',
      shortName: 'BCA',
      institution: 'VIT',
      period: '2024–2027',
      location: '',
      description: [],
      subjects: [
        { id: 'subject-computer-vision', name: 'Computer Vision', icon: 'eye', order: 1, published: true },
        { id: 'subject-image-processing', name: 'Image Processing', icon: 'image', order: 2, published: true },
        { id: 'subject-deep-learning', name: 'Deep Learning', icon: 'brain', order: 3, published: true },
        { id: 'subject-cyber-security', name: 'Cyber Security', icon: 'shield', order: 4, published: true },
        { id: 'subject-full-stack', name: 'Full Stack Development', icon: 'layers', order: 5, published: true },
        { id: 'subject-animation-vfx', name: 'Animation & VFX', icon: 'clapperboard', order: 6, published: true },
        { id: 'subject-operating-systems', name: 'Operating Systems', icon: 'layers', order: 7, published: true },
        { id: 'subject-machine-learning', name: 'Machine Learning', icon: 'brain', order: 8, published: true },
        { id: 'subject-hci', name: 'Human-Computer Interaction', icon: 'eye', order: 9, published: true },
        { id: 'subject-software-testing', name: 'Software Testing', icon: 'shield', order: 10, published: true },
        { id: 'subject-databases', name: 'Database Management Systems', icon: 'layers', order: 11, published: true },
        { id: 'subject-oops', name: 'Object-Oriented Programming', icon: 'book', order: 12, published: true },
        { id: 'subject-dsa', name: 'Data Structures & Algorithms', icon: 'book', order: 13, published: true },
        { id: 'subject-coa', name: 'Computer Organization & Architecture', icon: 'layers', order: 14, published: true },
        { id: 'subject-software-engineering', name: 'Software Engineering', icon: 'book', order: 15, published: true },
      ],
    },
  ],
};

export default education;
