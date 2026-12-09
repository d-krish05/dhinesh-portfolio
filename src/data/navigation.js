// Navigation items. `targetId` must match a section id on the page.
// Set `published: false` to hide an item; change `order` to reorder.

const navigation = [
  { id: 'nav-home', label: 'Home', targetId: 'home', order: 1, published: true },
  { id: 'nav-about', label: 'About', targetId: 'about', order: 2, published: true },
  { id: 'nav-skills', label: 'Skills', targetId: 'skills', order: 3, published: true },
  { id: 'nav-projects', label: 'Projects', targetId: 'projects', order: 4, published: true },
  { id: 'nav-journey', label: 'Journey', targetId: 'journey', order: 5, published: true },
  { id: 'nav-creative', label: 'Creative', targetId: 'creative', order: 6, published: true },
  { id: 'nav-contact', label: 'Contact', targetId: 'contact', order: 7, published: true },
];

export default navigation;
