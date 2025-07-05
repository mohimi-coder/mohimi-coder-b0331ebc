
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import ThemeToggle from '@/components/ThemeToggle';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-border' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold gradient-text">
            Mohamed<span className="text-tech-green">.</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 group ${
                  activeSection === item.id
                    ? 'text-tech-blue bg-tech-blue/10 shadow-lg shadow-tech-blue/20'
                    : 'text-foreground hover:text-tech-blue hover:bg-accent/50'
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                
                {/* Hover effect background */}
                <div className={`absolute inset-0 rounded-lg transition-all duration-300 ${
                  activeSection === item.id 
                    ? 'bg-tech-blue/10 border border-tech-blue/20' 
                    : 'bg-transparent group-hover:bg-gradient-to-r group-hover:from-tech-blue/5 group-hover:to-tech-purple/5'
                }`} />
                
                {/* Active indicator dot */}
                {activeSection === item.id && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-tech-blue rounded-full animate-pulse" />
                )}
                
                {/* Subtle glow effect on hover */}
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-tech-blue/10 via-transparent to-tech-purple/10 blur-sm" />
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <Button 
              variant="outline" 
              className="border-tech-blue text-tech-blue hover:bg-tech-blue hover:text-background transition-all duration-300 shadow-lg shadow-tech-blue/20 hover:shadow-tech-blue/40"
              onClick={() => window.open('https://github.com/mohimi-coder', '_blank')}
            >
              GitHub
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
