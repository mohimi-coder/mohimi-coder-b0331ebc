
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      title: "Frontend Development",
      description: "Responsive design and UI/UX integration with modern frameworks and technologies.",
      features: ["React & TypeScript", "Responsive Design", "UI/UX Integration", "Performance Optimization"],
      color: "tech-blue",
      icon: "🎨"
    },
    {
      title: "Backend Development",
      description: "Robust server-side solutions with REST APIs and efficient database management.",
      features: ["REST API Development", "Database Design", "Server Architecture", "Security Implementation"],
      color: "tech-green",
      icon: "⚙️"
    },
    {
      title: "Full Website Development",
      description: "Complete web solutions from initial design concept to final deployment and maintenance.",
      features: ["End-to-End Development", "Deployment & Hosting", "Maintenance & Support", "Performance Monitoring"],
      color: "tech-purple",
      icon: "🚀"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My <span className="gradient-text">Services</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          I offer comprehensive web development services to bring your digital ideas to life with 
          modern technologies and best practices.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="tech-glow bg-card/50 backdrop-blur-sm border-border/50 hover:border-border transition-all duration-300 group text-center"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader>
                <div className={`text-4xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <CardTitle className={`text-${service.color} mb-2`}>
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3 text-left">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm">
                      <div className={`w-2 h-2 bg-${service.color} rounded-full mr-3 flex-shrink-0`}></div>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
