// Logo registry: maps the `icon` key used in src/data/skills.js and src/data/projects.js to a logo component.
// Only logos that really exist in react-icons are listed. A skill whose key is missing here (Matplotlib, Oracle DB,
// JDBC, After Effects, VS Code ...) renders a monogram tile instead, or an image if the skill sets `iconUrl`.
//
// To add a logo: import it below and add one line. `color` is the brand colour; `dark` is an optional lighter
// variant used on dark backgrounds; `mono: true` uses the current text colour (for black/white logos).
import {
  SiPython, SiC, SiCplusplus, SiJavascript, SiPhp, SiHtml5, SiCss, SiBootstrap, SiTailwindcss, SiReact, SiJquery,
  SiNodedotjs, SiFlask, SiTensorflow, SiKeras, SiPytorch, SiScikitlearn, SiUltralytics, SiOpencv, SiNumpy, SiPandas,
  SiMysql, SiMongodb, SiFigma, SiBlender, SiDavinciresolve, SiGit, SiGithub, SiExpo, SiStreamlit,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { Webhook } from 'lucide-react';

export const techIcons = {
  python: { Icon: SiPython, color: '#3776AB' },
  java: { Icon: FaJava, color: '#E76F00' },
  c: { Icon: SiC, color: '#3F6FAE', dark: '#7FA6DB' },
  cpp: { Icon: SiCplusplus, color: '#00599C', dark: '#5AA2DC' },
  javascript: { Icon: SiJavascript, color: '#E8C800' },
  php: { Icon: SiPhp, color: '#777BB4' },
  html: { Icon: SiHtml5, color: '#E34F26' },
  css: { Icon: SiCss, color: '#1572B6', dark: '#4F9BE0' },
  bootstrap: { Icon: SiBootstrap, color: '#7952B3', dark: '#A98BDD' },
  tailwind: { Icon: SiTailwindcss, color: '#06B6D4' },
  react: { Icon: SiReact, color: '#2DB5D6' },
  jquery: { Icon: SiJquery, color: '#0769AD', dark: '#4A9ADB' },
  nodejs: { Icon: SiNodedotjs, color: '#5FA04E' },
  flask: { Icon: SiFlask, mono: true },
  'rest-api': { Icon: Webhook, color: '#7955F5', dark: '#A88CFF' },
  tensorflow: { Icon: SiTensorflow, color: '#FF6F00' },
  keras: { Icon: SiKeras, color: '#D00000', dark: '#FF5A5A' },
  pytorch: { Icon: SiPytorch, color: '#EE4C2C' },
  'scikit-learn': { Icon: SiScikitlearn, color: '#F7931E' },
  yolo: { Icon: SiUltralytics, color: '#111F68', dark: '#8EA2FF' },
  opencv: { Icon: SiOpencv, color: '#5C3EE8', dark: '#9C88FF' },
  numpy: { Icon: SiNumpy, color: '#4DABCF' },
  pandas: { Icon: SiPandas, color: '#150458', dark: '#9B8CFF' },
  mysql: { Icon: SiMysql, color: '#4479A1' },
  mongodb: { Icon: SiMongodb, color: '#47A248' },
  figma: { Icon: SiFigma, color: '#F24E1E' },
  blender: { Icon: SiBlender, color: '#E87D0D' },
  'davinci-resolve': { Icon: SiDavinciresolve, color: '#233A51', dark: '#7FB2E5' },
  git: { Icon: SiGit, color: '#F05032' },
  github: { Icon: SiGithub, mono: true },
  expo: { Icon: SiExpo, mono: true },
  streamlit: { Icon: SiStreamlit, color: '#FF4B4B' },
};

/** CSS variables consumed by the `.brand-scope` rule in index.css (handles light, dark and ink-tone sections). */
export function brandStyle(iconKey) {
  const entry = techIcons[iconKey];
  if (!entry) return {};
  if (entry.mono) return { '--brand': 'rgb(var(--c-fg))' };
  return { '--brand': entry.color, '--brand-dark': entry.dark ?? entry.color };
}
