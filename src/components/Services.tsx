import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Palette, Server, Rocket, Check } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Frontend Development",
      description: "Responsive design and UI/UX integration with modern frameworks and technologies.",
      features: ["React & TypeScript", "Responsive Design", "UI/UX Integration", "Performance Optimization"],
      color: "tech-blue",
      icon: Palette
    },
    {
      title: "Backend Development",
      description: "Robust server-side solutions with REST APIs and efficient database management.",
      features: ["REST API Development", "Database Design", "Server Architecture", "Security Implementation"],
      color: "tech-green",
      icon: Server
    },
    {
      title: "Full Website Development",
      description: "Complete web solutions from initial design concept to final deployment and maintenance.",
      features: ["End-to-End Development", "Deployment & Hosting", "Maintenance & Support", "Performance Monitoring"],
      color: "tech-purple",
      icon: Rocket
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-secondary/10 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-tech-purple/5 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4">
            <Badge variant="outline" className="text-tech-purple border-tech-purple/30 bg-tech-purple/10 px-4 py-1.5 text-sm font-semibold">
              What I Offer
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-4 max-w-3xl mx-auto leading-relaxed">
            I offer comprehensive web development services to bring your digital ideas to life with 
            modern technologies and best practices.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="group tech-glow bg-card/50 backdrop-blur-sm border-border/50 hover:border-tech-blue/30 transition-all duration-500 overflow-hidden card-hover animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="text-center space-y-4 pb-6">
                {/* Icon with animated background */}
                <div className="flex justify-center">
                  <div className={`relative p-6 bg-${service.color}/10 rounded-2xl group-hover:bg-${service.color}/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                    <service.icon className={`w-12 h-12 text-${service.color} group-hover:scale-110 transition-transform duration-500`} />
                    {/* Glow effect */}
                    <div className={`absolute inset-0 bg-${service.color}/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <CardTitle className={`text-2xl font-bold text-${service.color} group-hover:scale-105 transition-transform duration-300`}>
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-foreground/70 uppercase tracking-wider mb-4">Key Features</h4>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="group/item flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-all duration-300">
                        <div className={`flex-shrink-0 w-5 h-5 rounded-full bg-${service.color}/10 flex items-center justify-center group-hover/item:bg-${service.color}/20 transition-colors duration-300`}>
                          <Check className={`w-3 h-3 text-${service.color}`} />
                        </div>
                        <span className="text-sm text-muted-foreground group-hover/item:text-foreground transition-colors duration-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-tech-blue/10 via-tech-purple/10 to-tech-green/10 border border-border/30 backdrop-blur-sm">
            <Rocket className="w-4 h-4 text-tech-purple" />
            <p className="text-sm text-muted-foreground">
              Ready to start your next project? <a href="#contact" className="text-tech-blue font-semibold hover:underline">Let's talk</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
