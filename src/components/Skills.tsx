import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Code, Wrench, Target, TrendingUp } from 'lucide-react';

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories = [
    {
      title: "Languages",
      icon: Code,
      color: "tech-blue",
      skills: [
        { name: "C", level: 90 },
        { name: "C++", level: 85 },
        { name: "Python", level: 80 },
        { name: "JavaScript", level: 85 },
        { name: "HTML", level: 95 },
        { name: "CSS", level: 90 }
      ]
    },
    {
      title: "Technologies",
      icon: Wrench,
      color: "tech-green",
      skills: [
        { name: "Docker", level: 75 },
        { name: "Linux", level: 80 },
        { name: "Git", level: 85 },
        { name: "Node.js", level: 70 },
        { name: "React", level: 75 }
      ]
    },
    {
      title: "Expertise Areas",
      icon: Target,
      color: "tech-purple",
      skills: [
        { name: "Frontend Development", level: 85 },
        { name: "Backend Development", level: 90 },
        { name: "Web Design", level: 80 },
        { name: "System Programming", level: 85 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-gradient-to-b from-background via-secondary/10 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-tech-green/5 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4">
            <Badge variant="outline" className="text-tech-green border-tech-green/30 bg-tech-green/10 px-4 py-1.5 text-sm font-semibold">
              <TrendingUp className="w-3 h-3 mr-2 inline" />
              Skills & Expertise
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A comprehensive overview of my technical proficiencies and areas of expertise
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={category.title} 
              className="tech-glow p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-tech-blue/30 transition-all duration-500 animate-fade-in card-hover"
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className={`p-3 bg-${category.color}/10 rounded-xl`}>
                  <category.icon className={`w-6 h-6 text-${category.color}`} />
                </div>
                <h3 className={`text-2xl font-bold text-${category.color}`}>
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skill.name}
                    className="space-y-3 group"
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    style={{ animationDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.05)}s` }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold text-foreground group-hover:text-tech-blue transition-colors duration-300">
                        {skill.name}
                      </span>
                      <span className={`text-sm font-mono font-bold text-${category.color} bg-${category.color}/10 px-2 py-1 rounded group-hover:scale-110 transition-transform duration-300`}>
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className="relative w-full bg-secondary/50 rounded-full h-3 overflow-hidden border border-border/30">
                      <div 
                        className={`absolute inset-0 bg-gradient-to-r from-${category.color} to-${category.color}/60 rounded-full transition-all duration-1000 ease-out ${
                          hoveredSkill === skill.name ? 'shadow-lg animate-pulse' : ''
                        }`}
                        style={{ 
                          width: `${skill.level}%`,
                          transform: hoveredSkill === skill.name ? 'scaleY(1.1)' : 'scaleY(1)',
                        }}
                      >
                        {/* Animated shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional info section */}
        <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-tech-blue/10 via-tech-purple/10 to-tech-green/10 border border-border/30 backdrop-blur-sm">
            <TrendingUp className="w-4 h-4 text-tech-blue" />
            <p className="text-sm text-muted-foreground">
              Continuously learning and expanding my skill set
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
