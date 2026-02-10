
import { Button } from '@/components/ui/button';
import { ArrowDown, Code, Sparkles, Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Enhanced background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30 backdrop-blur-[0.5px]"></div>
      
      {/* Animated grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,210,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,210,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-slide-up max-w-6xl mx-auto">
          {/* Status indicator with enhanced styling */}
          <div className="mb-10 flex justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-tech-green/20 to-tech-blue/20 border border-tech-green/30 backdrop-blur-sm hover:border-tech-green/50 transition-all duration-300 hover:shadow-lg hover:shadow-tech-green/20">
              <div className="relative">
                <div className="w-2.5 h-2.5 bg-tech-green rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-2.5 h-2.5 bg-tech-green rounded-full animate-ping"></div>
              </div>
              <span className="text-sm text-tech-green font-semibold tracking-wide">Available for Projects</span>
            </div>
          </div>

          {/* Enhanced Profile Image with floating animation */}
          <div className="mb-12 flex justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="relative group">
              {/* Animated gradient ring */}
              <div className="absolute -inset-5 bg-gradient-to-r from-tech-blue via-tech-purple to-tech-green rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-all duration-500 animate-pulse"></div>
              
              {/* Profile image container */}
              <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-background shadow-2xl ring-4 ring-tech-blue/30 group-hover:ring-tech-purple/50 transition-all duration-500">
                <img 
                  src="https://i.postimg.cc/SKk3sxgz/mohimi.jpg" 
                  alt="Mohamed Himi"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-tech-blue/20 via-transparent to-tech-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Status badge */}
              <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-gradient-to-br from-tech-green to-tech-blue rounded-full border-4 border-background flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Code className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>

          {/* Enhanced Main content */}
          <div className="space-y-8 mb-14 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="flex items-center justify-center gap-3 mb-2">
              <Sparkles className="w-6 h-6 text-tech-purple animate-pulse" />
              <span className="text-lg md:text-xl text-muted-foreground font-mono tracking-wider">Hello World! I'm</span>
              <Sparkles className="w-6 h-6 text-tech-blue animate-pulse" />
            </div>
            
            {/* Name with enhanced gradient */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-tight tracking-tight">
              <span className="bg-gradient-to-r from-tech-blue via-tech-purple to-tech-green bg-clip-text text-transparent bg-300% animate-gradient-x drop-shadow-2xl">
                Mohamed
              </span>
            </h1>
            
            {/* Title and description */}
            <div className="space-y-5 max-w-4xl mx-auto">
              <div className="text-2xl md:text-4xl lg:text-5xl font-bold">
                <span className="text-tech-blue font-mono text-3xl md:text-4xl">&lt;</span>
                <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"> Full Stack Developer </span>
                <span className="text-tech-blue font-mono text-3xl md:text-4xl">/&gt;</span>
              </div>
              
              <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
                Crafting <span className="text-tech-green font-semibold">digital experiences</span> with modern technologies and <span className="text-tech-purple font-semibold">clean code</span>
                <span className="inline-block w-1 h-7 bg-tech-green ml-2 animate-pulse align-middle"></span>
              </p>
            </div>

            {/* Tech stack tags */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {['React', 'TypeScript', 'Node.js', 'Docker', 'C/C++'].map((tech, index) => (
                <span 
                  key={tech}
                  className="px-4 py-2 text-sm font-mono bg-secondary/50 backdrop-blur-sm border border-border/50 rounded-full hover:border-tech-blue/50 hover:bg-tech-blue/10 transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Enhanced action buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-16 animate-fade-in" style={{ animationDelay: '1s' }}>
            <Button 
              size="lg" 
              className="group bg-gradient-to-r from-tech-blue to-tech-purple hover:from-tech-blue/90 hover:to-tech-purple/90 text-white font-bold px-10 py-6 text-lg shadow-2xl hover:shadow-tech-blue/50 transition-all duration-500 transform hover:scale-105 backdrop-blur-sm border border-tech-blue/30 hover:-translate-y-1"
              onClick={() => scrollToSection('projects')}
            >
              <Code className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              View My Work
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="group border-2 border-tech-green text-tech-green hover:bg-tech-green hover:text-background px-10 py-6 text-lg font-bold shadow-xl hover:shadow-tech-green/50 transition-all duration-500 transform hover:scale-105 backdrop-blur-sm hover:-translate-y-1"
              onClick={() => scrollToSection('contact')}
            >
              <Mail className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              Get In Touch
            </Button>
          </div>

          {/* Social links */}
          <div className="flex justify-center items-center gap-6 mb-12 animate-fade-in" style={{ animationDelay: '1.2s' }}>
            <Button
              variant="ghost"
              size="icon"
              className="w-12 h-12 rounded-full border border-border/50 hover:border-tech-blue hover:bg-tech-blue/10 hover:scale-110 transition-all duration-300"
              onClick={() => window.open('https://github.com/mohimi-coder', '_blank')}
            >
              <Github className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-12 h-12 rounded-full border border-border/50 hover:border-tech-green hover:bg-tech-green/10 hover:scale-110 transition-all duration-300"
              onClick={() => window.open('https://linkedin.com/in/mohamed-himi1', '_blank')}
            >
              <Linkedin className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-12 h-12 rounded-full border border-border/50 hover:border-tech-purple hover:bg-tech-purple/10 hover:scale-110 transition-all duration-300"
              onClick={() => window.open('mailto:mhimi1337@gmail.com', '_blank')}
            >
              <Mail className="w-5 h-5" />
            </Button>
          </div>

          {/* Scroll indicator */}
          <div 
            className="flex flex-col items-center gap-2 cursor-pointer group animate-fade-in" 
            onClick={() => scrollToSection('about')}
            style={{ animationDelay: '1.4s' }}
          >
            <span className="text-sm text-muted-foreground font-medium group-hover:text-tech-blue transition-colors duration-300">Scroll to explore</span>
            <ArrowDown className="w-6 h-6 text-tech-blue animate-bounce group-hover:text-tech-purple transition-colors duration-300" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
          