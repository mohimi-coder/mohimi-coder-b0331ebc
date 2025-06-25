
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-tech-blue rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-tech-purple rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-tech-green rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-slide-up">
          {/* Profile Image */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-tech-blue animate-glow">
                <img 
                  src="/lovable-uploads/eeefbf21-d5e0-41a2-a72c-c55febbc45cc.png" 
                  alt="Mohamed Himi"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-tech-green rounded-full border-2 border-background"></div>
            </div>
          </div>

          {/* Main content */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            Hello, I'm <span className="gradient-text">Mohamed</span>
          </h1>
          
          <div className="text-xl md:text-2xl lg:text-3xl mb-4 text-muted-foreground">
            <span className="text-tech-blue font-mono">Full Stack Developer</span>
          </div>
          
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-muted-foreground">
            Building modern web solutions from front to back<span className="terminal-cursor"></span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-tech-blue hover:bg-tech-blue/80 text-background font-semibold px-8 py-3 tech-glow"
              onClick={() => scrollToSection('projects')}
            >
              View Projects
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-tech-green text-tech-green hover:bg-tech-green hover:text-background px-8 py-3"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </Button>
            <Button 
              variant="ghost" 
              size="lg"
              className="text-tech-purple hover:text-tech-purple/80 hover:bg-tech-purple/10 px-8 py-3"
              onClick={() => window.open('https://github.com/mohimi-coder', '_blank')}
            >
              GitHub
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-tech-blue" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
