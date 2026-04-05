import SectionBlock from './SectionBlock';

const experiences = [
  {
    role: 'Full Stack Developer Intern',
    company: 'NITGyanam Consultancy (NIT Patna) Patna, Bihar (On-site)',
    period: 'Dec 2025 – Jan 2026',
    description:
      '– Architected and deployed a production-grade full-stack construction marketplace using React (TypeScript), Node.js, Express.js, and Firebase, replacing manual lead tracking with an automated digital pipeline.\n– Designed and implemented JWT role-based authentication with 3 distinct user roles (client, contractor, admin), enforcing secure access control across all API endpoints.\n– Built a 5-touchpoint lead capture pipeline (popup, form, calculator, quote, registration) with Firebase Firestore storage and a real-time admin conversion dashboard.\n– Deployed a production CI/CD pipeline (Vercel + Railway) with environment-variable-secured Firebase credentials, achieving zero-downtime deployments.',
  },
  {
    role: 'Freelance UI/UX Designer',
    company: 'Fiverr (Remote) International Clients',
    period: 'May 2020 – Feb 2024',
    description:
      '– Delivered 50+ design projects — including NFT illustrations, UI/UX prototypes, and branding assets — to global clients while maintaining a 5-star rating.\n– Managed multiple concurrent client projects, handling requirement gathering, design iterations, and final delivery independently — building strong async communication skills.',
  },
];

const ExperienceSection = () => (
  <SectionBlock id="experience" title="Experience">
    <div className="space-y-12">
      {experiences.map((exp) => (
        <div
          key={exp.role}
          className="relative pl-8 md:pl-0 border-l md:border-l-0 border-black/20 md:grid md:grid-cols-[1fr_2fr] md:gap-8 pb-12 last:pb-0"
        >
          <div className="md:text-right md:pr-8 md:border-r border-black/20 relative">
            <div className="hidden md:block absolute top-1 -right-[5px] w-[9px] h-[9px] rounded-none bg-black"></div>
            <div className="md:hidden absolute top-1 -left-[5px] w-[9px] h-[9px] rounded-none bg-black"></div>

            <h4 className="font-mono text-xs tracking-widest text-foreground/60 uppercase mb-1">
              {exp.period}
            </h4>
            <h3 className="font-bold text-base md:text-lg">{exp.company}</h3>
          </div>

          <div className="mt-2 md:mt-0">
            <h3 className="text-base font-bold text-foreground md:hidden mb-2">
              {exp.role}
            </h3>
            <h3 className="text-lg font-bold text-foreground hidden md:block mb-3">
              {exp.role}
            </h3>
            <ul className="list-disc ml-4 space-y-2 body-text text-sm">
              {exp.description.split('\n').filter(Boolean).map((point, i) => (
                <li key={i}>{point.replace(/^–\s*/, '')}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </SectionBlock>
);

export default ExperienceSection;
