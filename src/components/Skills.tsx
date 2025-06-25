
import { useState } from 'react';

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories = [
    {
      title: "Languages",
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
      title: "Areas",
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
    <section id="skills" className="py-20 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category) => (
            <div key={category.title} className="tech-glow p-6 rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm">
              <h3 className={`text-xl font-semibold mb-6 text-${category.color}`}>
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div 
                    key={skill.name}
                    className="space-y-2"
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className={`text-xs text-${category.color}`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r from-${category.color} to-${category.color}/60 rounded-full transition-all duration-1000 ease-out ${
                          hoveredSkill === skill.name ? 'animate-glow' : ''
                        }`}
                        style={{ 
                          width: `${skill.level}%`,
                          transform: hoveredSkill === skill.name ? 'scaleY(1.2)' : 'scaleY(1)'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
