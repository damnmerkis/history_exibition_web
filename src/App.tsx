import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Idea } from '@/components/sections/Idea';
import { Gallery } from '@/components/sections/Gallery';
import { Process } from '@/components/sections/Process';
import { Space } from '@/components/sections/Space';
import { Audience } from '@/components/sections/Audience';
import { Collaboration } from '@/components/sections/Collaboration';
import { Finale } from '@/components/sections/Finale';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ink-950 text-ink-50">
      <Navigation />
      <main>
        <Hero />
        <Idea />
        <Gallery />
        <Process />
        <Space />
        <Audience />
        <Collaboration />
        <Finale />
      </main>
      <Footer />
    </div>
  );
}

export default App;
