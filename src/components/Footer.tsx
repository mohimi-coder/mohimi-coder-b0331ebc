import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { Button } from './ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-b from-secondary/30 to-background border-t border-border/50 py-12 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-tech-blue/5 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold gradient-text mb-2">Mohamed<span className="text-tech-green">.</span></h3>
            <p className="text-sm text-muted-foreground max-w-md">
              Full Stack Developer passionate about building exceptional digital experiences
            </p>
          </div>
          
          {/* Social Links */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-tech-blue/10 hover:text-tech-blue transition-all duration-300 hover:scale-110"
              onClick={() => window.open('https://github.com/mohimi-coder', '_blank')}
            >
              <Github className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-tech-green/10 hover:text-tech-green transition-all duration-300 hover:scale-110"
              onClick={() => window.open('https://linkedin.com/in/mohamed-himi1', '_blank')}
            >
              <Linkedin className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-tech-purple/10 hover:text-tech-purple transition-all duration-300 hover:scale-110"
              onClick={() => window.open('mailto:mhimi1337@gmail.com', '_blank')}
            >
              <Mail className="w-5 h-5" />
            </Button>
          </div>

          {/* Scroll to Top */}
          <Button
            variant="outline"
            size="icon"
            className="rounded-full border-2 border-tech-blue/30 hover:border-tech-blue hover:bg-tech-blue/10 transition-all duration-300 hover:scale-110"
            onClick={scrollToTop}
          >
            <ArrowUp className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="border-t border-border/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {currentYear} Mohamed Himi. Built with <Heart className="w-4 h-4 inline text-red-500 animate-pulse" /> and modern web technologies.
            </p>
            
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="text-tech-blue font-mono">React</span>
              <span>•</span>
              <span className="text-tech-green font-mono">TypeScript</span>
              <span>•</span>
              <span className="text-tech-purple font-mono">Tailwind CSS</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
