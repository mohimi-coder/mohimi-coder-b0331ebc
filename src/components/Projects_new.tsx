import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Star } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Minishell",
      description: "A custom shell written in C that replicates Unix command behavior with advanced features like piping, redirections, and built-in commands.",
      tech: ["C", "Unix", "Shell Scripting"],
      color: "tech-blue",
      features: ["Command parsing", "Process management", "Signal handling", "Environment variables"],
      githubUrl: "https://github.com/mohimi-coder/minishell",
      image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=400&h=250&fit=crop&crop=center",
      featured: true
    },
    {
      title: "Cub3D",
      description: "A simple 3D game engine using raycasting techniques, inspired by classic games like Wolfenstein 3D.",
      tech: ["C", "Graphics", "Raycasting"],
      color: "tech-green",
      features: ["3D rendering", "Texture mapping", "Player movement", "Collision detection"],
      githubUrl: "https://github.com/mohimi-coder/cub3D",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=250&fit=crop&crop=center",
      featured: true
    },
    {
      title: "Philosophers",
      description: "A multithreading/concurrency project solving the classic dining philosophers problem with proper synchronization.",
      tech: ["C", "Threading", "Mutexes"],
      color: "tech-purple",
      features: ["Thread synchronization", "Deadlock prevention", "Resource management", "Performance optimization"],
      githubUrl: "https://github.com/mohimi-coder/Philosophers",
      image: "https://i.postimg.cc/DfptWDjt/358173087-503686b3-f6ae-4851-8a7d-9feab20cee39.png",
      featured: false
    },
    {
      title: "Push_swap",
      description: "An algorithm project involving two stacks (Stack A and Stack B) where Stack A contains a random list of unorganized numbers that need to be sorted using a limited set of operations.",
      tech: ["C", "Algorithms", "Data Structures"],
      color: "tech-blue",
      features: ["Stack manipulation", "Sorting algorithms", "Operation optimization", "Memory management"],
      githubUrl: "https://github.com/mohimi-coder/push_swap",
      image: "https://i.postimg.cc/y8WV2cJZ/maxresdefault.jpg",
      featured: false
    },
    {
      title: "ft_irc",
      description: "A socket programming project implementing an IRC (Internet Relay Chat) server with multiple client support.",
      tech: ["C++", "Networking", "Sockets"],
      color: "tech-green",
      features: ["Client-server architecture", "Real-time messaging", "Channel management", "User authentication"],
      githubUrl: "https://github.com/mohimi-coder/ft-irc",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop&crop=center",
      featured: false
    },
    {
      title: "Inception",
      description: "A Docker-based setup project showcasing container orchestration and multi-service architecture with automated deployment.",
      tech: ["Docker", "DevOps", "Nginx"],
      color: "tech-purple",
      features: ["Container orchestration", "Service isolation", "Automated deployment", "Load balancing"],
      githubUrl: "https://github.com/mohimi-coder/inception",
      image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=400&h=250&fit=crop&crop=center",
      featured: false
    },
    {
      title: "ft_transcendence",
      description: "A full-stack real-time multiplayer Pong game with social features, built as the final project of 42's common core curriculum.",
      tech: ["Next.js", "React", "Node.js", "better-sqlite3", "socketio", "Docker"],
      color: "tech-purple",
      features: [
        "Real-time multiplayer gameplay",
        "User authentication & authorization",
        "Live chat system",
        "Friend system & matchmaking",
        "Game history & statistics",
        "Responsive UI/UX design"
      ],
      githubUrl: "https://github.com/mohimi-coder/ft_transcendence-",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=250&fit=crop&crop=center",
      featured: true
    }
  ];

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-background via-secondary/10 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-tech-blue/5 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4">
            <Badge variant="outline" className="text-tech-blue border-tech-blue/30 bg-tech-blue/10 px-4 py-1.5 text-sm font-semibold">
              Portfolio
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-4 max-w-3xl mx-auto leading-relaxed">
            Here are some of my notable software projects that showcase my expertise in systems programming, 
            web development, and software architecture.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={project.title} 
              className="group relative tech-glow bg-card/50 backdrop-blur-sm border-border/50 hover:border-tech-blue/30 transition-all duration-500 overflow-hidden card-hover hover:shadow-2xl"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                animation: 'slide-up 0.6s ease-out'
              }}
            >
              {/* Featured badge */}
              {project.featured && (
                <div className="absolute top-4 left-4 z-20">
                  <Badge className="bg-gradient-to-r from-tech-blue to-tech-purple text-white border-none shadow-lg">
                    <Star className="w-3 h-3 mr-1" fill="white" />
                    Featured
                  </Badge>
                </div>
              )}

              {/* Project image with enhanced overlay */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
                
                {/* Hover overlay with links */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="bg-background/90 backdrop-blur-sm hover:bg-tech-blue hover:text-white transition-all duration-300 shadow-lg"
                    onClick={() => window.open(project.githubUrl || 'https://github.com/mohimi-coder', '_blank')}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Source
                  </Button>
                </div>

                {/* Status indicator */}
                <div className={`absolute top-4 right-4 w-3 h-3 rounded-full animate-pulse shadow-lg`} 
                     style={{ backgroundColor: `var(--${project.color})` }}>
                </div>
              </div>

              <CardHeader className="space-y-3 pb-4">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className={`text-2xl font-bold group-hover:text-tech-blue transition-colors duration-300`}>
                    {project.title}
                  </CardTitle>
                </div>
                <CardDescription className="text-muted-foreground leading-relaxed line-clamp-3">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-5">
                {/* Key Features */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-foreground/70 uppercase tracking-wider">Key Features</h4>
                  <ul className="text-sm text-muted-foreground space-y-1.5">
                    {project.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-start">
                        <div className={`w-1.5 h-1.5 rounded-full mt-1.5 mr-2 flex-shrink-0`} 
                             style={{ backgroundColor: `var(--${project.color})` }}>
                        </div>
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className={`px-3 py-1 text-xs font-mono border-${project.color}/30 hover:border-${project.color} hover:bg-${project.color}/10 transition-colors duration-300`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                {/* View Code Button */}
                <Button 
                  variant="outline" 
                  size="sm" 
                  className={`w-full border-${project.color} text-${project.color} hover:bg-${project.color} hover:text-background font-semibold transition-all duration-300 group/btn`}
                  onClick={() => window.open(project.githubUrl || 'https://github.com/mohimi-coder', '_blank')}
                >
                  <Github className="w-4 h-4 mr-2 group-hover/btn:rotate-12 transition-transform duration-300" />
                  View Source Code
                  <ExternalLink className="w-3 h-3 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View more on GitHub */}
        <div className="mt-16 text-center animate-fade-in">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-tech-blue text-tech-blue hover:bg-tech-blue hover:text-background px-8 py-6 text-lg font-bold shadow-xl hover:shadow-tech-blue/50 transition-all duration-500 hover:scale-105"
            onClick={() => window.open('https://github.com/mohimi-coder', '_blank')}
          >
            <Github className="w-5 h-5 mr-2" />
            View More on GitHub
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
