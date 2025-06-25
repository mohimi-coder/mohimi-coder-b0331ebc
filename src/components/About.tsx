
const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            About <span className="gradient-text">Me</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="tech-glow p-6 rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Hey, my name is <span className="text-tech-blue font-semibold">Mohamed Himi</span>. 
                  I'm a full stack developer passionate about coding, building scalable software, 
                  and exploring the core concepts of computer science.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-tech-green">Education Journey</h3>
                <div className="space-y-3">
                  <div className="border-l-2 border-tech-blue pl-4">
                    <h4 className="font-semibold">Computer Science & Programming</h4>
                    <p className="text-sm text-muted-foreground">1337 Coding School • Currently studying</p>
                  </div>
                  <div className="border-l-2 border-tech-purple pl-4">
                    <h4 className="font-semibold">Bachelor's in Mathematics and Coding</h4>
                    <p className="text-sm text-muted-foreground">2020 - 2023</p>
                  </div>
                  <div className="border-l-2 border-tech-green pl-4">
                    <h4 className="font-semibold">Baccalaureate in Physical Sciences</h4>
                    <p className="text-sm text-muted-foreground">2019</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="tech-glow p-8 rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-4 text-tech-blue">What I Do</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-tech-green rounded-full mt-2"></div>
                    <p className="text-muted-foreground">Build robust backend systems with C/C++ and Python</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-tech-blue rounded-full mt-2"></div>
                    <p className="text-muted-foreground">Create responsive frontend experiences with modern web technologies</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-tech-purple rounded-full mt-2"></div>
                    <p className="text-muted-foreground">Design and implement full-stack solutions from concept to deployment</p>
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
