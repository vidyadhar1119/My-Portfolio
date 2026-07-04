import { useScrollReveal } from '../hooks/useScrollReveal';
import Hero from '../components/Home';

export default function Home() {
  useScrollReveal();
  return <Hero />;
}