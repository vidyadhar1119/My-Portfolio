import { useScrollReveal } from '../hooks/useScrollReveal';
import SkillsSection from '../components/Skills';
export default function Skills() {
  useScrollReveal();
  return <SkillsSection />;
}