
import { Button } from '@/components/ui/button';
import { ArrowDown, Code, Sparkles } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-tech-blue rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-tech-purple rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-tech-green rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full bg-[linear-gradient(rgba(0,210,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,210,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-slide-up max-w-5xl mx-auto">
          {/* Status indicator */}
          <div className="mb-8 flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tech-green/10 border border-tech-green/20">
              <div className="w-2 h-2 bg-tech-green rounded-full animate-pulse"></div>
              <span className="text-sm text-tech-green font-medium">Available for projects</span>
            </div>
          </div>

          {/* Enhanced Profile Image */}
          <div className="mb-8 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-tech-blue via-tech-purple to-tech-green rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-all duration-300"></div>
              <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-tech-blue/30 backdrop-blur-sm">
                <img 
                  src="/lovable-uploads/eeefbf21-d5e0-41a2-a72c-c55febbc45cc.png" 
                  alt="Mohamed Himi"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-tech-green rounded-full border-4 border-background flex items-center justify-center">
                <Code className="w-3 h-3 text-background" />
              </div>
            </div>
          </div>

          {/* Enhanced Main content */}
          <div className="space-y-6 mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-tech-purple animate-pulse" />
              <span className="text-lg text-muted-foreground font-mono">Hello World! I'm</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-tech-blue via-tech-purple to-tech-green bg-clip-text text-transparent bg-300% animate-gradient-x">
                Mohamed
              </span>
            </h1>
            
            <div className="space-y-3">
              <div className="text-2xl md:text-3xl lg:text-4xl font-semibold">
                <span className="text-tech-blue font-mono">&lt;</span>
                <span className="text-foreground">Full Stack Developer</span>
                <span className="text-tech-blue font-mono">/&gt;</span>
              </div>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Crafting digital experiences with modern technologies and clean code
                <span className="inline-block w-1 h-6 bg-tech-green ml-1 animate-pulse"></span>
              </p>
            </div>
          </div>

          {/* Enhanced action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-tech-blue to-tech-purple hover:from-tech-blue/80 hover:to-tech-purple/80 text-white font-semibold px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              onClick={() => scrollToSection('projects')}
            >
              <Code className="w-5 h-5 mr-2" />
              View Projects
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-tech-green text-tech-green hover:bg-tech-green hover:text-background px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </Button>
            <Button 
              variant="ghost" 
              size="lg"
              className="text-tech-purple hover:text-tech-purple/80 hover:bg-tech-purple/10 px-8 py-4 text-lg font-semibold border-2 border-transparent hover:border-tech-purple/20 transition-all duration-300"
              onClick={() => window.open('https://github.com/mohimi-coder', '_blank')}
            >
              GitHub →
            </Button>
          </div>

          {/* Tech stack preview */}
          <div className="mb-12">
            <p className="text-sm text-muted-foreground mb-4 font-mono">Built with</p>
            <div className="flex flex-wrap justify-center gap-4">
              {['React', 'TypeScript', 'Python', 'Node.js', 'Tailwind'].map((tech, index) => (
                <span 
                  key={tech}
                  className="px-3 py-1 bg-secondary/50 border border-border/50 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground hover:border-tech-blue/50 transition-all duration-300"
                  style={{animationDelay: `${index * 100}ms`}}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <span className="text-xs text-muted-foreground font-mono">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-tech-blue/50 rounded-full flex justify-center">
              <ArrowDown className="w-4 h-4 text-tech-blue animate-pulse mt-1" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
