import { Github, ExternalLink } from 'lucide-react';
import SectionBlock from './SectionBlock';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { playHover, playClick } from '@/hooks/useSoundEffects';

const projects = [
  {
    title: 'NITGyanam Constructions Platform',
    isNew: true,
    description:
      '– Built a full-stack B2B marketplace where clients post construction requirements and contractors submit bids — contact details unlocked only upon selection, reducing connection time from days to hours.\n– Implemented Firebase Firestore for real-time data sync, JWT auth with 3 roles, and a live admin dashboard tracking lead conversions across 5 sources.\n– Live in production with CI/CD on Vercel + Railway; zero-downtime deployment with secured environment configuration.',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'Firebase', 'Vercel'],
    githubUrl: 'https://github.com/nitgyanamconstructions-dotcom/nitgyanam-constructions',
    liveUrl: 'https://nitgyanam-constructions.vercel.app/',
  },
  {
    title: 'AI Travel Planning Agent',
    description:
      '– Developed an AI travel planner leveraging OpenAI function calling to generate personalised multi-day itineraries with real-time POI data from OpenStreetMap and Wikivoyage.\n– Implemented a conversational feedback loop that iteratively refines recommendations based on user preferences, improving itinerary relevance dynamically.',
    tags: ['Python', 'Streamlit', 'OpenAI API', 'OpenStreetMap', 'Wikivoyage'],
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    title: 'PenguinOS — Custom x86 Operating System',
    description:
      '– Built a bare-metal x86 OS kernel with GRUB bootloader from scratch — implemented GDT, IDT, PIC remapping, and a 256-vector interrupt table handling all CPU exceptions and hardware IRQs.\n– Developed PS/2 keyboard and VGA text-mode drivers using direct port I/O and memory-mapped I/O with zero OS abstractions, plus a custom 800x600x32bpp framebuffer with bitmap font rendering.\n– Shipped 3 kernel-space apps (calculator, text editor, snake game) driven by keyboard interrupts and a timer IRQ game loop, compiled via a freestanding GCC cross-compilation pipeline.',
    tags: ['C', 'x86 Assembly', 'NASM', 'GCC', 'GRUB'],
    githubUrl: 'https://github.com/Ayush-Aryan-0/PenguinOS',
    liveUrl: '#',
  },
];

const ProjectsSection = () => (
  <SectionBlock id="projects" title="Projects">
    <div className="flex md:grid md:grid-cols-2 lg:grid-cols-2 gap-8 overflow-x-auto md:overflow-x-visible pt-6 pb-12 md:py-0 snap-x snap-mandatory scrollbar-hide px-4 md:px-0 -mx-4 md:mx-0">
      {projects.map((project) => (
        <div
          key={project.title}
          onMouseEnter={playHover}
          className="group relative border-4 border-black p-8 flex flex-col justify-between hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-1 hover:-translate-y-1 transition-all duration-300 bg-white min-w-[300px] w-full md:w-auto snap-start rounded-none"
        >
          {'isNew' in project && project.isNew && (
            <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-[10px] font-black uppercase tracking-tighter border-4 border-black z-10 rotate-12 group-hover:rotate-6 transition-transform rounded-none">
              LATEST WORK
            </div>
          )}
          <div>
            <h3 className="text-xl font-black text-foreground group-hover:underline decoration-4 underline-offset-4">
              {project.title}
            </h3>
            <ul className="list-disc ml-4 mt-4 space-y-1 body-text text-sm font-normal leading-relaxed">
              {project.description.split('\n').filter(Boolean).map((point, i) => (
                <li key={i}>{point.replace(/^–\s*/, '')}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="font-mono text-[10px] font-bold border border-black/10 px-1.5 py-0"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-black/10">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-black bg-white text-[10px] font-black uppercase tracking-wider transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-black hover:text-white rounded-none"
            >
              <Github className="w-3.5 h-3.5" />
              Source
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-black bg-white text-[10px] font-black uppercase tracking-wider transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-black hover:text-white rounded-none"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-12 flex justify-center md:justify-start">
      <a
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        onClick={playClick}
        className="group flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] border-b-2 border-black pb-1 hover:gap-4 transition-all"
      >
        <Github className="w-4 h-4" />
        View All Projects
      </a>
    </div>
  </SectionBlock>
);

export default ProjectsSection;
