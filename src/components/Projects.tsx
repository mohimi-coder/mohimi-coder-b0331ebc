
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Projects = () => {
  const projects = [
    {
      title: "Minishell",
      description: "A custom shell written in C that replicates Unix command behavior with advanced features like piping, redirections, and built-in commands.",
      tech: ["C", "Unix", "Shell Scripting"],
      color: "tech-blue",
      features: ["Command parsing", "Process management", "Signal handling", "Environment variables"],
      githubUrl: "https://github.com/mohimi-coder/minishell",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop&crop=center"
    },
    {
      title: "Cub3D",
      description: "A simple 3D game engine using raycasting techniques, inspired by classic games like Wolfenstein 3D.",
      tech: ["C", "Graphics", "Raycasting"],
      color: "tech-green",
      features: ["3D rendering", "Texture mapping", "Player movement", "Collision detection"],
      githubUrl: "https://github.com/mohimi-coder/cub3D",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop&crop=center"
    },
    {
      title: "Philosophers",
      description: "A multithreading/concurrency project solving the classic dining philosophers problem with proper synchronization.",
      tech: ["C", "Threading", "Mutexes"],
      color: "tech-purple",
      features: ["Thread synchronization", "Deadlock prevention", "Resource management", "Performance optimization"],
      githubUrl: "https://github.com/mohimi-coder/Philosophers",
      image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=400&h=250&fit=crop&crop=center"
    },
    {
      title: "Push_swap",
      description: "An algorithm project involving two stacks (Stack A and Stack B) where Stack A contains a random list of unorganized numbers that need to be sorted using a limited set of operations.",
      tech: ["C", "Algorithms", "Data Structures"],
      color: "tech-blue",
      features: ["Stack manipulation", "Sorting algorithms", "Operation optimization", "Memory management"],
      githubUrl: "https://github.com/mohimi-coder/push_swap",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=250&fit=crop&crop=center"
    },
    {
      title: "ft_irc",
      description: "A socket programming project implementing an IRC (Internet Relay Chat) server with multiple client support.",
      tech: ["C++", "Networking", "Sockets"],
      color: "tech-green",
      features: ["Client-server architecture", "Real-time messaging", "Channel management", "User authentication"],
      githubUrl: "https://github.com/mohimi-coder/ft-irc",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=250&fit=crop&crop=center"
    },
    {
      title: "Inception",
      description: "A Docker-based setup project showcasing container orchestration and multi-service architecture with automated deployment.",
      tech: ["Docker", "DevOps", "Nginx"],
      color: "tech-purple",
      features: ["Container orchestration", "Service isolation", "Automated deployment", "Load balancing"],
      githubUrl: "https://github.com/mohimi-coder/inception",
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=250&fit=crop&crop=center"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my notable software projects that showcase my expertise in systems programming, 
          web development, and software architecture.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={project.title} 
              className="tech-glow bg-card/50 backdrop-blur-sm border-border/50 hover:border-border transition-all duration-300 group overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className={`absolute top-4 right-4 w-3 h-3 bg-${project.color} rounded-full animate-pulse`}></div>
              </div>

              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className={`text-${project.color} group-hover:text-${project.color}/80 transition-colors`}>
                    {project.title}
                  </CardTitle>
                </div>
                <CardDescription className="text-muted-foreground">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground">Key Features:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <div className={`w-1.5 h-1.5 bg-${project.color} rounded-full mr-2`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech}
                      className={`px-3 py-1 text-xs font-mono bg-${project.color}/10 text-${project.color} rounded-full border border-${project.color}/20`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  className={`w-full border-${project.color} text-${project.color} hover:bg-${project.color} hover:text-background`}
                  onClick={() => window.open(project.githubUrl || 'https://github.com/mohimi-coder', '_blank')}
                >
                  View Code
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
