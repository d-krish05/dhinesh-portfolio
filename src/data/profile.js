// Personal profile content. Update text here; the Hero and About sections render from it.

const profile = {
  name: 'Dhinesh',
  greeting: "HELLO, I'M",
  displayName: 'DHINESH',
  intro:
    'Turning ideas into meaningful digital experiences through code, creativity and intelligent technology.',
  roles: [
    { id: 'role-fullstack', label: 'Full Stack Developer', order: 1, published: true },
    { id: 'role-app', label: 'App Developer', order: 2, published: true },
    { id: 'role-aiml', label: 'AI & ML Enthusiast', order: 3, published: true },
    { id: 'role-frontend', label: 'Frontend Developer', order: 4, published: true },
    { id: 'role-uiux', label: 'UI/UX Designer', order: 5, published: true },
    { id: 'role-creative', label: 'Creative Technologist', order: 6, published: true },
  ],
  about: {
    headline: 'Building intuitive web and mobile experiences for the next generation of digital products.',
    paragraphs: [
      'I am a BCA student at VIT with a passion for building modern web applications, mobile experiences and AI-powered solutions. I enjoy transforming ideas into elegant, user-friendly digital products.',
      'From responsive websites and React applications to machine learning projects and mobile development, I focus on creating experiences that combine functionality with beautiful design and real-world impact.',
    ],
    cta: { label: "Let's Connect", targetId: 'contact' },
  },
  // Hero call-to-action labels and targets.
  hero: {
    primaryCta: { label: 'Explore My Work', targetId: 'projects' },
    resumeCta: { label: 'Download Resume' },
  },
  // About-section avatar. The scene URL itself lives in .env (VITE_SPLINE_SCENE_URL), see docs/SPLINE-SETUP.md.
  avatar: {
    alt: 'Interactive 3D illustration of a developer working behind a laptop',
    fallbackAlt: 'Stylised illustration of a developer working behind a laptop',
  },
  // Put your PDF in public/resume/ and set `available: true`. Until then the button is hidden.
  resume: {
    file: '/resume/Dhinesh-Resume.pdf',
    downloadName: 'Dhinesh-Resume.pdf',
    available: false,
  },
};

export default profile;
