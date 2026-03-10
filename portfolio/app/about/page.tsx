import AboutTerminal from '@/components/about/AboutTerminal';

export const metadata = {
  title: 'About | Shubham Nigam',
  description: 'Learn more about Shubham Nigam, Software Engineer.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-start pt-28 pb-8 px-4">
      <AboutTerminal />
    </main>
  );
}