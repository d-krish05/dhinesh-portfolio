// Experience. Currently EMPTY on purpose: no work history was provided, so none is shown.
// When `items` has no published, verified entry, the section shows a quiet empty note instead.
//
// Entry fields:  id (stable, unique), order, published, verified (must be true to appear)
//   role, organization
//   optional:   period ('' hides it), location, type, summary, highlights: ['...'], technologies: [{ name, icon? }]
//
// Template (copy into `items`, replace EVERY value with real information, set verified: true):
//   {
//     id: 'exp-your-role-company', order: 1, published: true, verified: true,
//     role: 'Your role', organization: 'Organisation', period: 'Real dates', location: '',
//     summary: 'One honest sentence.', highlights: ['A real responsibility or result'],
//     technologies: [{ name: 'React', icon: 'react' }],
//   },

const experience = {
  title: 'Experience',
  showWhenEmpty: true, // false hides the whole block until there is an entry
  emptyMessage: 'No experience is listed yet. Work, internships and other roles will appear here when they are added.',
  items: [],
};

export default experience;
