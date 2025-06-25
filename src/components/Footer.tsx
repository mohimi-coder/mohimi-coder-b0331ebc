
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/30 border-t border-border/50 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-muted-foreground text-sm">
              © {currentYear} Mohamed Himi. Built with passion and modern web technologies.
            </p>
          </div>
          
          <div className="flex items-center space-x-6">
            <a 
              href="https://github.com/mohimi-coder" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-tech-blue transition-colors duration-300"
            >
              GitHub
            </a>
            <a 
              href="https://linkedin.com/in/mohamed-himi1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-tech-green transition-colors duration-300"
            >
              LinkedIn
            </a>
            <a 
              href="mailto:mhimi1337@gmail.com"
              className="text-muted-foreground hover:text-tech-purple transition-colors duration-300"
            >
              Email
            </a>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-border/30 text-center">
          <p className="text-xs text-muted-foreground">
            Designed and developed with <span className="text-tech-blue">React</span>, 
            <span className="text-tech-green"> TypeScript</span>, and 
            <span className="text-tech-purple"> Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
