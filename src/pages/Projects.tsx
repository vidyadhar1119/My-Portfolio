import { useScrollReveal } from '../hooks/useScrollReveal';
import ProjectsSection from '../components/Projects';
export default function Projects() {
  useScrollReveal();
  return <ProjectsSection />;
}