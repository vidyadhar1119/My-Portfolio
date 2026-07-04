import { useScrollReveal } from '../hooks/useScrollReveal';
import ContactSection from '../components/Contact';
export default function Contact() {
  useScrollReveal();
  return <ContactSection />;
}