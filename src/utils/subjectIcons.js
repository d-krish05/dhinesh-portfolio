import { Award, BookOpen, BrainCircuit, Briefcase, Clapperboard, Eye, Image, Layers, ShieldCheck } from 'lucide-react';

// Maps the `icon` string used on education subjects to an icon. Unknown keys fall back to a book.
export const subjectIcons = {
  eye: Eye,
  image: Image,
  brain: BrainCircuit,
  shield: ShieldCheck,
  layers: Layers,
  clapperboard: Clapperboard,
  book: BookOpen,
  award: Award,
  briefcase: Briefcase,
};
