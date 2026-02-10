import { Badge } from '@/components/ui/badge';
import { GraduationCap, Code2, Rocket, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-secondary/10 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-tech-purple/5 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block mb-4">
              <Badge variant="outline" className="text-tech-purple border-tech-purple/30 bg-tech-purple/10 px-4 py-1.5 text-sm font-semibold">
                About Me
              </Badge>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              Know Who <span className="gradient-text">I Am</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
            {/* Left column - Introduction */}
            <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="tech-glow p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-tech-blue/30 transition-all duration-500">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-tech-blue/10 rounded-xl">
                    <Code2 className="w-6 h-6 text-tech-blue" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Full Stack Developer</h3>
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      Hey, my name is <span className="text-tech-blue font-bold">Mohamed Himi</span>. 
                      I'm a passionate full stack developer who loves building <span className="text-tech-green font-semibold">scalable software</span> and 
                      exploring the core concepts of computer science.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4 mt-6 pt-6 border-t border-border/30">
                  <div className="flex items-center gap-3">
                    <Rocket className="w-5 h-5 text-tech-purple" />
                    <p className="text-muted-foreground">Passionate about <span className="text-foreground font-semibold">clean code</span> and elegant solutions</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-tech-green" />
                    <p className="text-muted-foreground">Focused on <span className="text-foreground font-semibold">continuous learning</span> and growth</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right column - What I Do */}
            <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="tech-glow p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-tech-green/30 transition-all duration-500">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-tech-green/10 rounded-xl">
                    <Rocket className="w-6 h-6 text-tech-green" />
                  </div>
                  <h3 className="text-2xl font-bold">What I Do</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="group p-4 rounded-xl hover:bg-secondary/50 transition-all duration-300 border border-transparent hover:border-tech-green/20">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-tech-green rounded-full mt-2 group-hover:scale-150 transition-transform duration-300"></div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Backend Systems</h4>
                        <p className="text-sm text-muted-foreground">Build robust backend systems with C/C++ and Python</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group p-4 rounded-xl hover:bg-secondary/50 transition-all duration-300 border border-transparent hover:border-tech-blue/20">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-tech-blue rounded-full mt-2 group-hover:scale-150 transition-transform duration-300"></div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Frontend Experiences</h4>
                        <p className="text-sm text-muted-foreground">Create responsive frontend experiences with modern web technologies</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group p-4 rounded-xl hover:bg-secondary/50 transition-all duration-300 border border-transparent hover:border-tech-purple/20">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-tech-purple rounded-full mt-2 group-hover:scale-150 transition-transform duration-300"></div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Full-Stack Solutions</h4>
                        <p className="text-sm text-muted-foreground">Design and implement complete solutions from concept to deployment</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Education Journey */}
          <div className="animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="tech-glow p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-tech-purple/10 rounded-xl">
                  <GraduationCap className="w-6 h-6 text-tech-purple" />
                </div>
                <h3 className="text-2xl font-bold">Education Journey</h3>
              </div>
              
              <div className="space-y-6">
                <div className="group relative pl-8 pb-8 border-l-2 border-tech-blue hover:border-tech-blue/60 transition-colors duration-300">
                  <div className="absolute left-0 top-0 w-4 h-4 bg-tech-blue rounded-full -translate-x-[9px] ring-4 ring-background group-hover:scale-125 transition-transform duration-300"></div>
                  <div className="bg-secondary/30 p-6 rounded-xl group-hover:bg-secondary/50 transition-all duration-300">
                    <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                      <h4 className="font-bold text-lg text-foreground">Computer Science & Programming</h4>
                      <Badge variant="outline" className="text-tech-blue border-tech-blue/30">In Progress</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">1337 Coding School</p>
                    <p className="text-xs text-muted-foreground">Currently studying advanced algorithms, systems programming, and full-stack development</p>
                  </div>
                </div>
                
                <div className="group relative pl-8 pb-8 border-l-2 border-tech-purple hover:border-tech-purple/60 transition-colors duration-300">
                  <div className="absolute left-0 top-0 w-4 h-4 bg-tech-purple rounded-full -translate-x-[9px] ring-4 ring-background group-hover:scale-125 transition-transform duration-300"></div>
                  <div className="bg-secondary/30 p-6 rounded-xl group-hover:bg-secondary/50 transition-all duration-300">
                    <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                      <h4 className="font-bold text-lg text-foreground">Bachelor's in Mathematics and Coding</h4>
                      <Badge variant="outline" className="text-tech-purple border-tech-purple/30">2020 - 2023</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Foundation in mathematical thinking and programming principles</p>
                  </div>
                </div>
                
                <div className="group relative pl-8 border-l-2 border-tech-green hover:border-tech-green/60 transition-colors duration-300">
                  <div className="absolute left-0 top-0 w-4 h-4 bg-tech-green rounded-full -translate-x-[9px] ring-4 ring-background group-hover:scale-125 transition-transform duration-300"></div>
                  <div className="bg-secondary/30 p-6 rounded-xl group-hover:bg-secondary/50 transition-all duration-300">
                    <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                      <h4 className="font-bold text-lg text-foreground">Baccalaureate in Physical Sciences</h4>
                      <Badge variant="outline" className="text-tech-green border-tech-green/30">2019</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Scientific foundation with focus on problem-solving and analytical thinking</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
