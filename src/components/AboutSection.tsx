import SectionBlock from './SectionBlock';
import AnimatedAvatar from './AnimatedAvatar';
import { BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
const AboutSection = () => (
  <SectionBlock id="about" title="About me">
    <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
      <AnimatedAvatar />
      <div className="flex-1">
        <p className="body-text max-w-2xl mb-8">
          I'm Ayush Aryan, a Computer Science Engineer and Full Stack Developer based in Patna, India. I design intuitive interfaces, build scalable web applications, and integrate AI into products that solve real problems. With experience ranging from freelance design to production deployments, I bring both creative thinking and engineering precision to every project.
        </p>
        <Link
          to="/story"
          className="group relative inline-flex items-center gap-3 px-6 py-3 border-2 border-black bg-white text-black text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-black hover:text-white rounded-none"
        >
          <BookOpen className="w-4 h-4" />
          <span>My story</span>
        </Link>
      </div>
    </div>
  </SectionBlock>
);

export default AboutSection;
