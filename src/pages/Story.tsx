import Navbar from '@/components/Navbar';
import Footer from '@/components/Finale'; // Using Finale as footer
import CustomCursor from '@/components/CustomCursor';
import ScrollToTop from '@/components/ScrollToTop';

const Story = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CustomCursor />
      <Navbar />
      <ScrollToTop />
      
      <main className="pt-32 pb-16 px-6 md:px-12 max-w-4xl mx-auto">
        <h1 className="heading-brutal text-4xl md:text-6xl mb-12">My Story</h1>
        
        <div className="space-y-8 body-text text-lg">
          <p>
            I'm a Computer Science Engineer with a multidisciplinary background that sits at the intersection of full stack development, UI/UX design, and artificial intelligence. I don't just build software — I think about the people who will use it, the systems that will run it, and the problems it's meant to solve.
          </p>
          
          <p>
            My journey started in design. For nearly four years, I worked as a freelance graphic designer on Fiverr, delivering over 50 projects — spanning UI/UX prototypes, NFT illustrations, and brand identities — to clients across the world. That experience gave me something most developers don't have early on: a deep sensitivity to aesthetics, a discipline around deadlines, and the ability to communicate complex ideas clearly to non-technical stakeholders.
          </p>
          
          <p>
            Over time, my work evolved from designing interfaces to building them. Today, I work as a full stack developer, crafting end-to-end web applications using React, TypeScript, Node.js, Express, and Firebase. I have taken projects from a blank Figma canvas all the way to a live, production-ready deployment — complete with CI/CD pipelines, role-based authentication, and real-time data systems.
          </p>
          
          <p>
            Beyond the web, I have a genuine curiosity for what lies under the surface of technology. I have built a custom x86 operating system kernel entirely from scratch in C and Assembly — implementing interrupt handlers, memory-mapped drivers, and a framebuffer graphics system with zero OS abstractions. I have also worked with AI and machine learning, integrating OpenAI's function calling API to build intelligent, conversational applications that adapt to user input dynamically.
          </p>
          
          <p>
            What ties all of this together is a belief that great software is never just functional — it is thoughtful. Every design decision, every architectural choice, and every line of code I write is guided by that principle.
          </p>
          
          <p className="font-bold">
            If you are looking for someone who can lead a project from concept to completion — someone who speaks both design and engineering — I would love to work with you.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Story;
