// All skills live here. Edit this file only; the Skills section renders from it.
//
// Category fields:  id (stable, unique), name, order, published
// Skill fields:     id (stable, unique), name, order, published
//   optional:       icon      key from src/utils/techIcons.js (real brand logo)
//                   iconUrl   path to your own logo image, e.g. '/icons/tech/matplotlib.svg' (used when there is no `icon`)
//                   monogram  1-3 letters shown when there is no logo (defaults to the initials of `name`)
// Proficiency levels are deliberately not stored: none were provided.

const skills = {
  title: 'Skills',
  intro: 'The languages, frameworks and tools I know, grouped by what they are for.',
  categories: [
    {
      id: 'skillcat-programming', name: 'Programming Languages', order: 1, published: true,
      skills: [
        { id: 'skill-python', name: 'Python', icon: 'python', order: 1, published: true },
        { id: 'skill-java', name: 'Java', icon: 'java', order: 2, published: true },
        { id: 'skill-c', name: 'C', icon: 'c', order: 3, published: true },
        { id: 'skill-cpp', name: 'C++', icon: 'cpp', order: 4, published: true },
        { id: 'skill-javascript', name: 'JavaScript', icon: 'javascript', order: 5, published: true },
        { id: 'skill-php', name: 'PHP', icon: 'php', order: 6, published: true },
      ],
    },
    {
      id: 'skillcat-frontend', name: 'Frontend Development', order: 2, published: true,
      skills: [
        { id: 'skill-html', name: 'HTML', icon: 'html', order: 1, published: true },
        { id: 'skill-css', name: 'CSS', icon: 'css', order: 2, published: true },
        { id: 'skill-bootstrap', name: 'Bootstrap', icon: 'bootstrap', order: 3, published: true },
        { id: 'skill-tailwind', name: 'Tailwind CSS', icon: 'tailwind', order: 4, published: true },
        { id: 'skill-react', name: 'React', icon: 'react', order: 5, published: true },
        { id: 'skill-jquery', name: 'jQuery', icon: 'jquery', order: 6, published: true },
      ],
    },
    {
      id: 'skillcat-backend', name: 'Backend Development', order: 3, published: true,
      skills: [
        { id: 'skill-nodejs', name: 'Node.js', icon: 'nodejs', order: 1, published: true },
        { id: 'skill-flask', name: 'Flask', icon: 'flask', order: 2, published: true },
        { id: 'skill-rest', name: 'REST APIs', icon: 'rest-api', order: 3, published: true },
      ],
    },
    {
      id: 'skillcat-aiml', name: 'AI & Machine Learning', order: 4, published: true,
      skills: [
        { id: 'skill-tensorflow', name: 'TensorFlow', icon: 'tensorflow', order: 1, published: true },
        { id: 'skill-keras', name: 'Keras', icon: 'keras', order: 2, published: true },
        { id: 'skill-pytorch', name: 'PyTorch', icon: 'pytorch', order: 3, published: true },
        { id: 'skill-sklearn', name: 'Scikit-learn', icon: 'scikit-learn', order: 4, published: true },
        { id: 'skill-yolo', name: 'YOLO', icon: 'yolo', order: 5, published: true },
      ],
    },
    {
      id: 'skillcat-cv', name: 'Computer Vision', order: 5, published: true,
      skills: [
        { id: 'skill-opencv', name: 'OpenCV', icon: 'opencv', order: 1, published: true },
        { id: 'skill-numpy', name: 'NumPy', icon: 'numpy', order: 2, published: true },
        { id: 'skill-pandas', name: 'Pandas', icon: 'pandas', order: 3, published: true },
        { id: 'skill-matplotlib', name: 'Matplotlib', monogram: 'Mp', order: 4, published: true },
      ],
    },
    {
      id: 'skillcat-databases', name: 'Databases', order: 6, published: true,
      skills: [
        { id: 'skill-mysql', name: 'MySQL', icon: 'mysql', order: 1, published: true },
        { id: 'skill-mongodb', name: 'MongoDB', icon: 'mongodb', order: 2, published: true },
        { id: 'skill-oracle', name: 'Oracle DB', monogram: 'Or', order: 3, published: true },
        { id: 'skill-jdbc', name: 'JDBC', monogram: 'JD', order: 4, published: true },
      ],
    },
    {
      id: 'skillcat-creative', name: 'Design & Creative Tools', order: 7, published: true,
      skills: [
        { id: 'skill-figma', name: 'Figma', icon: 'figma', order: 1, published: true },
        { id: 'skill-blender', name: 'Blender', icon: 'blender', order: 2, published: true },
        { id: 'skill-aftereffects', name: 'Adobe After Effects', monogram: 'Ae', order: 3, published: true },
        { id: 'skill-davinci', name: 'DaVinci Resolve', icon: 'davinci-resolve', order: 4, published: true },
      ],
    },
    {
      id: 'skillcat-tools', name: 'Development Tools', order: 8, published: true,
      skills: [
        { id: 'skill-vscode', name: 'VS Code', monogram: 'VS', order: 1, published: true },
        { id: 'skill-git', name: 'Git', icon: 'git', order: 2, published: true },
        { id: 'skill-github', name: 'GitHub', icon: 'github', order: 3, published: true },
        { id: 'skill-expo', name: 'Expo', icon: 'expo', order: 4, published: true },
        { id: 'skill-streamlit', name: 'Streamlit', icon: 'streamlit', order: 5, published: true },
      ],
    },
  ],
};

export default skills;
